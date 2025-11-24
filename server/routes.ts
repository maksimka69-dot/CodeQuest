import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertPlayerSchema, insertProgressSchema } from "@shared/schema";
import { z } from "zod";
import { evaluateCode } from "./codeRunner";

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Player endpoints
  app.post("/api/players", async (req, res) => {
    try {
      const data = insertPlayerSchema.parse(req.body);
      const existing = await storage.getPlayerByUsername(data.username);
      
      if (existing) {
        return res.json(existing);
      }
      
      const player = await storage.createPlayer(data);
      res.json(player);
    } catch (error) {
      res.status(400).json({ error: "Invalid player data" });
    }
  });

  app.get("/api/players/:id", async (req, res) => {
    const player = await storage.getPlayer(req.params.id);
    if (!player) {
      return res.status(404).json({ error: "Player not found" });
    }
    res.json(player);
  });

  app.get("/api/players/username/:username", async (req, res) => {
    const player = await storage.getPlayerByUsername(req.params.username);
    if (!player) {
      return res.status(404).json({ error: "Player not found" });
    }
    res.json(player);
  });

  // Challenge endpoints
  app.get("/api/challenges", async (req, res) => {
    const challenges = await storage.getAllChallenges();
    
    // Remove solution from response
    const publicChallenges = challenges.map(({ solution, ...challenge }) => challenge);
    res.json(publicChallenges);
  });

  app.get("/api/challenges/:id", async (req, res) => {
    const challenge = await storage.getChallenge(req.params.id);
    if (!challenge) {
      return res.status(404).json({ error: "Challenge not found" });
    }
    
    // Remove solution from response
    const { solution, ...publicChallenge } = challenge;
    res.json(publicChallenge);
  });

  // Progress endpoints
  app.get("/api/progress/:playerId", async (req, res) => {
    const progress = await storage.getPlayerProgress(req.params.playerId);
    res.json(progress);
  });

  app.get("/api/progress/:playerId/:challengeId", async (req, res) => {
    const progress = await storage.getChallengeProgress(
      req.params.playerId,
      req.params.challengeId
    );
    res.json(progress || null);
  });

  // Code submission and testing
  app.post("/api/submit", async (req, res) => {
    try {
      const { playerId, challengeId, code, timeSpent } = req.body;

      if (!playerId || !challengeId || !code) {
        return res.status(400).json({ error: "Missing required fields" });
      }

      const challenge = await storage.getChallenge(challengeId);
      if (!challenge) {
        return res.status(404).json({ error: "Challenge not found" });
      }

      const player = await storage.getPlayer(playerId);
      if (!player) {
        return res.status(404).json({ error: "Player not found" });
      }

      // Parse test cases
      const testCases = JSON.parse(challenge.testCases);
      
      // Run tests in isolated VM
      const evaluation = await evaluateCode(code, testCases);
      const results = evaluation.results;
      const allPassed = evaluation.allPassed;
      const executionError = evaluation.error;

      // Update progress
      const existingProgress = await storage.getChallengeProgress(playerId, challengeId);
      const attempts = (existingProgress?.attempts || 0) + 1;
      
      const progressUpdate: any = {
        attempts,
        lastAttempt: new Date()
      };

      if (allPassed) {
        progressUpdate.completed = true;
        
        if (!existingProgress?.bestTime || timeSpent < existingProgress.bestTime) {
          progressUpdate.bestTime = timeSpent;
        }

        // Update player XP and coins only if first completion
        if (!existingProgress?.completed) {
          const xpNeeded = calculateXPNeeded(player.level);
          const newXP = player.xp + challenge.xpReward;
          const newCoins = player.coins + challenge.coinReward;
          
          let newLevel = player.level;
          let remainingXP = newXP;
          
          // Check for level up
          while (remainingXP >= calculateXPNeeded(newLevel)) {
            remainingXP -= calculateXPNeeded(newLevel);
            newLevel++;
          }

          await storage.updatePlayer(playerId, {
            xp: remainingXP,
            level: newLevel,
            coins: newCoins
          });

          const updatedPlayer = await storage.getPlayer(playerId);
          const progress = await storage.updateProgress(playerId, challengeId, progressUpdate);

          return res.json({
            success: true,
            tests: results,
            error: executionError,
            player: updatedPlayer,
            progress,
            levelUp: newLevel > player.level ? {
              newLevel,
              xpReward: challenge.xpReward,
              coinReward: challenge.coinReward
            } : null
          });
        }
      }

      const progress = await storage.updateProgress(playerId, challengeId, progressUpdate);

      res.json({
        success: allPassed,
        tests: results,
        error: executionError,
        player,
        progress,
        levelUp: null
      });

    } catch (error: any) {
      console.error("Submission error:", error);
      res.status(500).json({ error: error.message || "Internal server error" });
    }
  });

  // Test code without submitting
  app.post("/api/test", async (req, res) => {
    try {
      const { challengeId, code } = req.body;

      if (!challengeId || !code) {
        return res.status(400).json({ error: "Missing required fields" });
      }

      const challenge = await storage.getChallenge(challengeId);
      if (!challenge) {
        return res.status(404).json({ error: "Challenge not found" });
      }

      const testCases = JSON.parse(challenge.testCases);

      const evaluation = await evaluateCode(code, testCases);

      res.json({
        tests: evaluation.results,
        error: evaluation.error
      });

    } catch (error: any) {
      console.error("Test error:", error);
      res.status(500).json({ error: error.message || "Internal server error" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}

function calculateXPNeeded(level: number): number {
  return Math.floor(100 * Math.pow(1.5, level - 1));
}
