// Simple client-side storage for player ID
const PLAYER_ID_KEY = "codeMasterPlayerId";

export function getStoredPlayerId(): string | null {
  return localStorage.getItem(PLAYER_ID_KEY);
}

export function setStoredPlayerId(playerId: string): void {
  localStorage.setItem(PLAYER_ID_KEY, playerId);
}

export function clearStoredPlayerId(): void {
  localStorage.removeItem(PLAYER_ID_KEY);
}
