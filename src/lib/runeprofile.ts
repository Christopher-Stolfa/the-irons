/**
 * Typed client for the-irons-backend's RuneProfile proxy.
 *
 * Backend: `GET /api/v1/runeprofile/{username}` returns the upstream summary.
 * Configure the base URL via `NEXT_PUBLIC_API_BASE_URL` (default
 * `http://localhost:8000/api/v1`).
 */

const DEFAULT_API_BASE_URL = "http://localhost:8000/api/v1";

const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_BASE_URL ?? DEFAULT_API_BASE_URL
).replace(/\/+$/, "");

// Mirrors the FastAPI Path() constraint on `username` so we can reject
// obviously-invalid input before making a request.
const USERNAME_PATTERN = /^[A-Za-z0-9 _\-]+$/;
const USERNAME_MAX_LENGTH = 12;

export type RuneProfileSummary = Record<string, unknown>;

export class RuneProfileSearchError extends Error {
  readonly status: number | null;

  constructor(message: string, status: number | null = null) {
    super(message);
    this.name = "RuneProfileSearchError";
    this.status = status;
  }
}

export function validateUsername(raw: string): string {
  const username = raw.trim();
  if (!username) {
    throw new RuneProfileSearchError("Enter a username to search.");
  }
  if (username.length > USERNAME_MAX_LENGTH) {
    throw new RuneProfileSearchError(
      `Username must be ${USERNAME_MAX_LENGTH} characters or fewer.`,
    );
  }
  if (!USERNAME_PATTERN.test(username)) {
    throw new RuneProfileSearchError(
      "Username can only contain letters, numbers, spaces, hyphens, and underscores.",
    );
  }
  return username;
}

export async function searchRuneProfile(
  rawUsername: string,
  signal?: AbortSignal,
): Promise<RuneProfileSummary> {
  const username = validateUsername(rawUsername);
  const url = `${API_BASE_URL}/runeprofile/${encodeURIComponent(username)}`;

  let response: Response;
  try {
    response = await fetch(url, {
      headers: { Accept: "application/json" },
      signal,
    });
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") {
      throw error;
    }
    throw new RuneProfileSearchError(
      "Could not reach the backend. Is it running on " + API_BASE_URL + "?",
    );
  }

  if (response.ok) {
    try {
      return (await response.json()) as RuneProfileSummary;
    } catch {
      throw new RuneProfileSearchError(
        "Backend returned a malformed response.",
        response.status,
      );
    }
  }

  const detail = await readErrorDetail(response);
  throw new RuneProfileSearchError(
    detail ?? messageForStatus(response.status),
    response.status,
  );
}

async function readErrorDetail(response: Response): Promise<string | null> {
  try {
    const data = (await response.json()) as { detail?: unknown };
    if (typeof data.detail === "string") {
      return data.detail;
    }
    if (Array.isArray(data.detail) && data.detail.length > 0) {
      // FastAPI 422 validation errors come back as an array of objects.
      const first = data.detail[0] as { msg?: unknown };
      if (typeof first?.msg === "string") {
        return first.msg;
      }
    }
  } catch {
    // Body wasn't JSON; fall through to the generic message.
  }
  return null;
}

function messageForStatus(status: number): string {
  switch (status) {
    case 404:
      return "RuneProfile account not found.";
    case 422:
      return "That username is not valid.";
    case 429:
      return "Rate limit exceeded — try again in a minute.";
    case 502:
    case 503:
    case 504:
      return "RuneProfile is unreachable right now. Try again shortly.";
    default:
      return `Request failed with status ${status}.`;
  }
}
