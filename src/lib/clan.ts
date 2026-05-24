/**
 * Client for fetching clan members with models via the-irons-backend.
 *
 * Backend route: GET /api/v1/runeprofile/clan/{name}/members-with-models
 * Returns the full roster + base64 PLY model data in a single payload.
 */

const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000/api/v1"
).replace(/\/+$/, "");

export type ClanMemberWithModel = {
  username: string;
  accountType: {
    id: number;
    key: string;
    name: string;
  };
  clan: {
    rank: number;
    icon: number;
    title: string;
  };
  playerModelBase64: string | null;
};

export type ClanMembersResponse = {
  clanName: string;
  total: number;
  members: ClanMemberWithModel[];
};

export class ClanFetchError extends Error {
  readonly status: number | null;

  constructor(message: string, status: number | null = null) {
    super(message);
    this.name = "ClanFetchError";
    this.status = status;
  }
}

export async function fetchClanMembersWithModels(
  clanName: string,
  signal?: AbortSignal,
): Promise<ClanMembersResponse> {
  const url = `${API_BASE_URL}/runeprofile/clan/${encodeURIComponent(clanName)}/members-with-models`;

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
    throw new ClanFetchError(
      "Could not reach the backend. Is it running on " + API_BASE_URL + "?",
    );
  }

  if (!response.ok) {
    const detail = await readErrorDetail(response);
    throw new ClanFetchError(
      detail ?? `Failed to fetch clan members (status ${response.status}).`,
      response.status,
    );
  }

  try {
    return (await response.json()) as ClanMembersResponse;
  } catch {
    throw new ClanFetchError("Backend returned a malformed response.", response.status);
  }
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
