export interface CharacterQueryState {
  page: number;
  pageSize: number;
  name: string;
  status: string;
  gender: string;
}

export const DEFAULT_CHARACTER_QUERY: CharacterQueryState = {
  page: 0,
  pageSize: 20,
  name: "",
  status: "",
  gender: "",
};

export function parseCharacterQuery(searchParams: URLSearchParams): CharacterQueryState {
  const page = Number(searchParams.get("page"));
  const name = searchParams.get("name") || "";
  const status = searchParams.get("status") || "";
  const gender = searchParams.get("gender") || "";

  return {
    page: Number.isFinite(page) && page > 0 ? page - 1 : 0,
    pageSize: 20,
    name,
    status,
    gender,
  };
}

export function buildCharacterSearchParams(state: CharacterQueryState): string {
  const params = new URLSearchParams();

  if (state.page > 0) params.set("page", String(state.page + 1));
  if (state.name.trim()) params.set("name", state.name.trim());
  if (state.status) params.set("status", state.status);
  if (state.gender) params.set("gender", state.gender);

  return params.toString();
}

export function getCharactersErrorMessage(status?: number): string {
  if (status === 429) {
    return "Too many requests. Please wait a few minutes and try again.";
  }

  if (status === 401) {
    return "Session expired. Please sign in again.";
  }

  return "Failed to load characters.";
}
