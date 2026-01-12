import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { WdkService } from "./lib/wdk-service";

const COINGECKO_API = "https://api.coingecko.com/api/v3";

interface CoinGeckoPrice {
  bitcoin?: { mxn: number };
  tether?: { mxn: number };
}

let cachedPrices: { btcMxn: number; usdtMxn: number; lastUpdated: string } | null = null;
let lastFetchTime = 0;
const CACHE_DURATION = 60000;

async function fetchRealPrices(): Promise<{ btcMxn: number; usdtMxn: number }> {
  const now = Date.now();
  if (cachedPrices && now - lastFetchTime < CACHE_DURATION) {
    return { btcMxn: cachedPrices.btcMxn, usdtMxn: cachedPrices.usdtMxn };
  }

  try {
    const response = await fetch(
      `${COINGECKO_API}/simple/price?ids=bitcoin,tether&vs_currencies=mxn`
    );
    
    if (!response.ok) {
      throw new Error(`CoinGecko API error: ${response.status}`);
    }

    const data: CoinGeckoPrice = await response.json();
    const prices = {
      btcMxn: data.bitcoin?.mxn || 350000,
      usdtMxn: data.tether?.mxn || 17.5,
    };

    cachedPrices = { ...prices, lastUpdated: new Date().toISOString() };
    lastFetchTime = now;

    return prices;
  } catch (error) {
    console.error("Error fetching prices from CoinGecko:", error);
    return {
      btcMxn: cachedPrices?.btcMxn || 350000,
      usdtMxn: cachedPrices?.usdtMxn || 17.5,
    };
  }
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.get("/api/prices", async (req, res) => {
    try {
      const prices = await fetchRealPrices();
      res.json({
        btcMxn: Math.round(prices.btcMxn * 100) / 100,
        usdtMxn: Math.round(prices.usdtMxn * 100) / 100,
        lastUpdated: cachedPrices?.lastUpdated || new Date().toISOString(),
      });
    } catch (error) {
      console.error("Error in /api/prices:", error);
      res.status(500).json({ error: "Failed to fetch prices" });
    }
  });

  app.post("/api/wallet/generate", async (req, res) => {
    try {
      const mnemonic = WdkService.generateMnemonic();
      res.json({ mnemonic });
    } catch (error) {
      console.error("Error generating mnemonic:", error);
      res.status(500).json({ error: "Failed to generate mnemonic" });
    }
  });

  app.post("/api/wallet/validate", async (req, res) => {
    try {
      const { mnemonic } = req.body;
      if (!mnemonic || !Array.isArray(mnemonic)) {
        return res.status(400).json({ error: "Invalid mnemonic format" });
      }
      const isValid = WdkService.validateMnemonic(mnemonic);
      res.json({ valid: isValid });
    } catch (error) {
      console.error("Error validating mnemonic:", error);
      res.status(500).json({ error: "Failed to validate mnemonic" });
    }
  });

  app.get("/api/wallet/config", async (req, res) => {
    try {
      const config = WdkService.getDefaultConfig();
      res.json({
        hasAlchemyKey: !!process.env.ALCHEMY_API_KEY,
        hasElectrumServer: !!process.env.ELECTRUM_SERVER,
        sparkNetwork: config.sparkNetwork,
        requiredEnvVars: [
          {
            key: "ALCHEMY_API_KEY",
            description: "Alchemy API key for Polygon/EVM transactions",
            required: true,
            configured: !!process.env.ALCHEMY_API_KEY,
          },
          {
            key: "ELECTRUM_SERVER",
            description: "Electrum server for Bitcoin on-chain (optional, has default)",
            required: false,
            configured: !!process.env.ELECTRUM_SERVER,
          },
        ],
      });
    } catch (error) {
      res.status(500).json({ error: "Failed to get config" });
    }
  });

  return httpServer;
}
