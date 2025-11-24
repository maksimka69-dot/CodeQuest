import type { Player, Challenge, Progress } from "@shared/schema";

export async function getOrCreatePlayer(username: string): Promise<Player> {
  const response = await fetch("/api/players", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username }),
  });
  
  if (!response.ok) {
    throw new Error("Failed to create/get player");
  }
  
  return response.json();
}

export async function getPlayer(id: string): Promise<Player> {
  const response = await fetch(`/api/players/${id}`);
  
  if (!response.ok) {
    throw new Error("Failed to get player");
  }
  
  return response.json();
}

export async function getChallenges(): Promise<Omit<Challenge, "solution">[]> {
  const response = await fetch("/api/challenges");
  
  if (!response.ok) {
    throw new Error("Failed to get challenges");
  }
  
  return response.json();
}

export async function getChallenge(id: string): Promise<Omit<Challenge, "solution">> {
  const response = await fetch(`/api/challenges/${id}`);
  
  if (!response.ok) {
    throw new Error("Failed to get challenge");
  }
  
  return response.json();
}

export async function getPlayerProgress(playerId: string): Promise<Progress[]> {
  const response = await fetch(`/api/progress/${playerId}`);
  
  if (!response.ok) {
    throw new Error("Failed to get progress");
  }
  
  return response.json();
}

export async function testCode(challengeId: string, code: string) {
  const response = await fetch("/api/test", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ challengeId, code }),
  });
  
  if (!response.ok) {
    throw new Error("Failed to test code");
  }
  
  return response.json();
}

export async function submitCode(
  playerId: string,
  challengeId: string,
  code: string,
  timeSpent: number
) {
  const response = await fetch("/api/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ playerId, challengeId, code, timeSpent }),
  });
  
  if (!response.ok) {
    throw new Error("Failed to submit code");
  }
  
  return response.json();
}
