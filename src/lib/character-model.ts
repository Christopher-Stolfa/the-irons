/**
 * Utilities for parsing and fetching RuneProfile player models.
 *
 * Models are binary PLY files with per-vertex RGB colors, delivered
 * as base64-encoded strings in `{ playerModelBase64: string }` JSON.
 */

import { BufferGeometry } from "three";
import { PLYLoader } from "three/examples/jsm/loaders/PLYLoader.js";

const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000/api/v1"
).replace(/\/+$/, "");

export class CharacterModelError extends Error {
  readonly status: number | null;

  constructor(message: string, status: number | null = null) {
    super(message);
    this.name = "CharacterModelError";
    this.status = status;
  }
}

/**
 * Parse a base64-encoded PLY string into a centered BufferGeometry.
 * Used when the backend already provides the model data inline.
 */
export function parseModelBase64(base64: string): BufferGeometry {
  const buffer = base64ToArrayBuffer(base64);
  const loader = new PLYLoader();
  const geometry = loader.parse(buffer);

  geometry.computeBoundingBox();
  geometry.center();
  geometry.computeBoundingSphere();
  geometry.computeVertexNormals();

  return geometry;
}

type ModelResponse = {
  playerModelBase64?: unknown;
};

const geometryCache = new Map<string, BufferGeometry>();

/**
 * Fetch a single player's model from the backend proxy.
 * Used by the RuneProfile search page.
 */
export async function fetchCharacterModel(
  username: string,
  options?: { pet?: boolean; signal?: AbortSignal },
): Promise<BufferGeometry> {
  const trimmed = username.trim();
  if (!trimmed) {
    throw new CharacterModelError("Username is required.");
  }

  const pet = options?.pet ?? true;
  const cacheKey = `${trimmed.toLowerCase()}:${pet}`;
  const cached = geometryCache.get(cacheKey);
  if (cached) return cached;

  const url = `${API_BASE_URL}/runeprofile/${encodeURIComponent(trimmed)}/model?pet=${pet}`;

  let response: Response;
  try {
    response = await fetch(url, {
      headers: { Accept: "application/json" },
      signal: options?.signal,
    });
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") {
      throw error;
    }
    throw new CharacterModelError(
      "Could not reach the backend. Is it running on " + API_BASE_URL + "?",
    );
  }

  if (!response.ok) {
    const detail = await readErrorDetail(response);
    throw new CharacterModelError(
      detail ?? `Failed to load model (status ${response.status}).`,
      response.status,
    );
  }

  let payload: ModelResponse;
  try {
    payload = (await response.json()) as ModelResponse;
  } catch {
    throw new CharacterModelError(
      "Backend returned a malformed response.",
      response.status,
    );
  }

  if (typeof payload.playerModelBase64 !== "string") {
    throw new CharacterModelError(
      "Response is missing playerModelBase64.",
      response.status,
    );
  }

  const geometry = parseModelBase64(payload.playerModelBase64);
  geometryCache.set(cacheKey, geometry);
  return geometry;
}

async function readErrorDetail(response: Response): Promise<string | null> {
  try {
    const data = (await response.json()) as { detail?: unknown };
    if (typeof data.detail === "string") return data.detail;
  } catch {
    /* not JSON */
  }
  return null;
}

function base64ToArrayBuffer(base64: string): ArrayBuffer {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes.buffer;
}
