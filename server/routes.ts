import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { WdkService } from "./lib/wdk-service";
import { BtcWalletService } from "./lib/btc-wallet-service";
import { SparkWalletService } from "./lib/spark-wallet-service";
import { mnemonicSchema } from "@shared/schema";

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
      const electrumConfig = BtcWalletService.getElectrumConfig();
      res.json({
        bitcoinReady: true,
        sparkReady: SparkWalletService.isConfigured(),
        network: "mainnet",
        electrum: {
          host: electrumConfig.host,
          port: electrumConfig.port,
          network: electrumConfig.network,
        },
      });
    } catch (error) {
      res.status(500).json({ error: "Failed to get config" });
    }
  });

  app.post("/api/wallet/status", async (req, res) => {
    try {
      const result = mnemonicSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ error: "Invalid mnemonic format" });
      }

      const status = await WdkService.getAllWalletsStatus(result.data.mnemonic);
      res.json(status);
    } catch (error) {
      console.error("Error fetching wallet status:", error);
      res.status(500).json({ error: "Failed to fetch wallet status" });
    }
  });

  app.post("/api/btc/balance", async (req, res) => {
    try {
      const result = mnemonicSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ error: "Invalid mnemonic format" });
      }

      const balance = await BtcWalletService.showBalance(result.data.mnemonic);
      res.json(balance);
    } catch (error) {
      console.error("Error fetching BTC balance:", error);
      res.status(500).json({ error: "Failed to fetch balance" });
    }
  });

  app.post("/api/btc/address", async (req, res) => {
    try {
      const result = mnemonicSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ error: "Invalid mnemonic format" });
      }

      const address = await BtcWalletService.showReceiveAddress(result.data.mnemonic);
      res.json(address);
    } catch (error) {
      console.error("Error generating BTC address:", error);
      res.status(500).json({ error: "Failed to generate address" });
    }
  });

  app.post("/api/btc/estimate-fee", async (req, res) => {
    try {
      const { mnemonic, toAddress, amountSats } = req.body;
      
      const mnemonicResult = mnemonicSchema.safeParse({ mnemonic });
      if (!mnemonicResult.success) {
        return res.status(400).json({ error: "Invalid mnemonic format" });
      }
      
      if (!toAddress || typeof toAddress !== "string") {
        return res.status(400).json({ error: "Invalid destination address" });
      }
      
      if (!amountSats || typeof amountSats !== "number" || amountSats <= 0) {
        return res.status(400).json({ error: "Invalid amount" });
      }

      const feeEstimate = await BtcWalletService.estimateFee(
        mnemonicResult.data.mnemonic,
        toAddress,
        amountSats
      );
      res.json(feeEstimate);
    } catch (error) {
      console.error("Error estimating BTC fee:", error);
      res.status(500).json({ error: "Failed to estimate fee" });
    }
  });

  app.post("/api/btc/fee-rates", async (req, res) => {
    try {
      const result = mnemonicSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ error: "Invalid mnemonic format" });
      }

      const feeRates = await BtcWalletService.getAllFeeRates(result.data.mnemonic);
      res.json(feeRates);
    } catch (error) {
      console.error("Error fetching fee rates:", error);
      res.status(500).json({ error: "Failed to fetch fee rates" });
    }
  });

  app.post("/api/usdt/balance", async (req, res) => {
    try {
      const result = mnemonicSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ error: "Invalid mnemonic format" });
      }

      const balance = await SparkWalletService.showBalance(result.data.mnemonic);
      res.json(balance);
    } catch (error) {
      console.error("Error fetching USDT balance:", error);
      res.status(500).json({ error: "Failed to fetch USDT balance" });
    }
  });

  app.post("/api/usdt/address", async (req, res) => {
    try {
      const result = mnemonicSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ error: "Invalid mnemonic format" });
      }

      const address = await SparkWalletService.showAddress(result.data.mnemonic);
      res.json(address);
    } catch (error) {
      console.error("Error generating USDT address:", error);
      res.status(500).json({ error: "Failed to generate USDT address" });
    }
  });

  app.get("/api/usdt/config", async (req, res) => {
    try {
      res.json({
        configured: SparkWalletService.isConfigured(),
        network: "spark",
        derivationPath: "m/44'/998'/0'/0/0",
      });
    } catch (error) {
      res.status(500).json({ error: "Failed to get USDT config" });
    }
  });

  app.post("/api/btc/quote-send", async (req, res) => {
    try {
      const { mnemonic, toAddress, amountSats } = req.body;
      const mnemonicResult = mnemonicSchema.safeParse({ mnemonic });
      if (!mnemonicResult.success) {
        return res.status(400).json({ error: "Invalid mnemonic format" });
      }
      if (!toAddress || typeof toAddress !== "string") {
        return res.status(400).json({ error: "Invalid address" });
      }
      if (!amountSats || typeof amountSats !== "number" || amountSats <= 0) {
        return res.status(400).json({ error: "Invalid amount" });
      }

      const quote = await BtcWalletService.quoteSend(
        mnemonicResult.data.mnemonic,
        toAddress,
        amountSats
      );
      res.json(quote);
    } catch (error) {
      console.error("Error quoting BTC send:", error);
      res.status(500).json({ error: "Failed to quote transaction" });
    }
  });

  app.post("/api/btc/send", async (req, res) => {
    try {
      const { mnemonic, toAddress, amountSats } = req.body;
      const mnemonicResult = mnemonicSchema.safeParse({ mnemonic });
      if (!mnemonicResult.success) {
        return res.status(400).json({ error: "Invalid mnemonic format" });
      }
      if (!toAddress || typeof toAddress !== "string") {
        return res.status(400).json({ error: "Invalid address" });
      }
      if (!amountSats || typeof amountSats !== "number" || amountSats <= 0) {
        return res.status(400).json({ error: "Invalid amount" });
      }

      const result = await BtcWalletService.sendTransaction(
        mnemonicResult.data.mnemonic,
        toAddress,
        amountSats
      );
      res.json(result);
    } catch (error) {
      console.error("Error sending BTC:", error);
      res.status(500).json({ error: "Failed to send transaction" });
    }
  });

  app.post("/api/usdt/create-invoice", async (req, res) => {
    try {
      const { mnemonic, amount } = req.body;
      const mnemonicResult = mnemonicSchema.safeParse({ mnemonic });
      if (!mnemonicResult.success) {
        return res.status(400).json({ error: "Invalid mnemonic format" });
      }
      if (!amount || typeof amount !== "string") {
        return res.status(400).json({ error: "Invalid amount" });
      }
      if (!SparkWalletService.isConfigured()) {
        return res.status(422).json({ error: "SPARK_USDT_TOKEN_ID not configured" });
      }

      const invoice = await SparkWalletService.createInvoice(
        mnemonicResult.data.mnemonic,
        amount
      );
      res.json(invoice);
    } catch (error: any) {
      console.error("Error creating USDT invoice:", error);
      if (error?.message?.includes("Invalid amount")) {
        return res.status(400).json({ error: error.message });
      }
      res.status(500).json({ error: "Failed to create invoice" });
    }
  });

  app.post("/api/usdt/quote-send", async (req, res) => {
    try {
      const { mnemonic, toAddress, amount } = req.body;
      const mnemonicResult = mnemonicSchema.safeParse({ mnemonic });
      if (!mnemonicResult.success) {
        return res.status(400).json({ error: "Invalid mnemonic format" });
      }
      if (!toAddress || typeof toAddress !== "string") {
        return res.status(400).json({ error: "Invalid address" });
      }
      if (!amount || typeof amount !== "string") {
        return res.status(400).json({ error: "Invalid amount" });
      }

      const quote = await SparkWalletService.quoteSendUsdt(
        mnemonicResult.data.mnemonic,
        toAddress,
        amount
      );
      res.json(quote);
    } catch (error) {
      console.error("Error quoting USDT send:", error);
      res.status(500).json({ error: "Failed to quote transaction" });
    }
  });

  app.post("/api/usdt/send", async (req, res) => {
    try {
      const { mnemonic, toAddress, amount } = req.body;
      const mnemonicResult = mnemonicSchema.safeParse({ mnemonic });
      if (!mnemonicResult.success) {
        return res.status(400).json({ error: "Invalid mnemonic format" });
      }
      if (!toAddress || typeof toAddress !== "string") {
        return res.status(400).json({ error: "Invalid address" });
      }
      if (!amount || typeof amount !== "string") {
        return res.status(400).json({ error: "Invalid amount" });
      }

      const result = await SparkWalletService.sendUsdt(
        mnemonicResult.data.mnemonic,
        toAddress,
        amount
      );
      res.json(result);
    } catch (error) {
      console.error("Error sending USDT:", error);
      res.status(500).json({ error: "Failed to send transaction" });
    }
  });

  return httpServer;
}
