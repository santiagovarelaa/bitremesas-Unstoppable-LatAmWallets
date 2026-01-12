import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.get("/api/prices", async (req, res) => {
    try {
      const btcMxn = 350000 + Math.random() * 5000;
      const usdtMxn = 17.2 + Math.random() * 0.3;
      
      res.json({
        btcMxn: Math.round(btcMxn * 100) / 100,
        usdtMxn: Math.round(usdtMxn * 100) / 100,
        lastUpdated: new Date().toISOString(),
      });
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch prices" });
    }
  });

  app.post("/api/wallet/generate", async (req, res) => {
    const words = [
      "abandon", "ability", "able", "about", "above", "absent",
      "absorb", "abstract", "absurd", "abuse", "access", "accident"
    ];
    res.json({ mnemonic: words });
  });

  return httpServer;
}
