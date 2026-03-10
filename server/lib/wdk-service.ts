import WDK from "@tetherto/wdk";
import WalletManagerBtc from "@tetherto/wdk-wallet-btc";
import WalletManagerSpark from "@tetherto/wdk-wallet-spark";

const ELECTRUM_CONFIG = {
  electrum: {
    host: process.env.ELECTRUM_SERVER || "electrum.blockstream.info",
    port: parseInt(process.env.ELECTRUM_PORT || "50001"),
  },
  network: "bitcoin" as const,
};

const SPARK_CONFIG = {
  network: "MAINNET" as const,
};

const SPARK_USDT_TOKEN = process.env.SPARK_USDT_TOKEN_ID || "";

export interface WalletConfig {
  btcElectrumServer?: string;
  sparkNetwork?: "mainnet" | "testnet";
}

export interface WalletAddresses {
  btcSavings: string;
  usdtSavings: string;
  btcSpending: string;
  usdtSpending: string;
}

export interface AllWalletsStatus {
  bitcoin: { address: string; balanceSats: string; balanceBtc: string };
  spark: { address: string; balanceSats: string; usdtBalance: string };
}

export class WdkService {
  static generateMnemonic(): string[] {
    const seedPhrase = WDK.getRandomSeedPhrase();
    return seedPhrase.split(" ");
  }

  static validateMnemonic(mnemonic: string[]): boolean {
    try {
      const seedPhrase = mnemonic.join(" ");
      if (mnemonic.length !== 12) return false;
      new WDK(seedPhrase);
      return true;
    } catch {
      return false;
    }
  }

  static createFullWdk(mnemonic: string[]): WDK {
    const seedPhrase = mnemonic.join(" ");
    const wdk = new WDK(seedPhrase)
      .registerWallet("bitcoin", WalletManagerBtc as any, ELECTRUM_CONFIG)
      .registerWallet("spark", WalletManagerSpark as any, SPARK_CONFIG);
    return wdk;
  }

  static createBtcWdk(mnemonic: string[]): WDK {
    const seedPhrase = mnemonic.join(" ");
    return new WDK(seedPhrase)
      .registerWallet("bitcoin", WalletManagerBtc as any, ELECTRUM_CONFIG);
  }

  static createSparkWdk(mnemonic: string[]): WDK {
    const seedPhrase = mnemonic.join(" ");
    return new WDK(seedPhrase)
      .registerWallet("spark", WalletManagerSpark as any, SPARK_CONFIG);
  }

  static async getAllWalletsStatus(mnemonic: string[]): Promise<AllWalletsStatus> {
    const wdk = this.createFullWdk(mnemonic);

    try {
      const accounts = {
        bitcoin: await wdk.getAccount("bitcoin", 0),
        spark: await wdk.getAccount("spark", 0),
      };

      const btcAddress = await accounts.bitcoin.getAddress();
      const sparkAddress = await accounts.spark.getAddress();

      const btcBalance = await accounts.bitcoin.getBalance();
      const sparkBalance = await accounts.spark.getBalance();

      let usdtBalance = "0.00";
      if (SPARK_USDT_TOKEN) {
        try {
          const tokenBalance = await (accounts.spark as any).getTokenBalance(SPARK_USDT_TOKEN);
          const numBalance = Number(tokenBalance?.toString() || "0") / 1e6;
          usdtBalance = numBalance.toFixed(2);
        } catch (err) {
          console.log("Could not fetch USDT token balance:", err);
        }
      }

      const btcSats = btcBalance.toString();
      const btcNum = Number(btcBalance) / 100000000;

      return {
        bitcoin: {
          address: btcAddress || "",
          balanceSats: btcSats,
          balanceBtc: btcNum.toFixed(8),
        },
        spark: {
          address: sparkAddress || "",
          balanceSats: sparkBalance.toString(),
          usdtBalance,
        },
      };
    } finally {
      wdk.dispose();
    }
  }

  static getSparkUsdtToken(): string {
    return SPARK_USDT_TOKEN;
  }

  static isSparkConfigured(): boolean {
    return !!SPARK_USDT_TOKEN;
  }

  static getElectrumConfig() {
    return {
      host: ELECTRUM_CONFIG.electrum.host,
      port: ELECTRUM_CONFIG.electrum.port,
      network: ELECTRUM_CONFIG.network,
    };
  }

  static getDefaultConfig(): WalletConfig {
    return {
      btcElectrumServer: `${ELECTRUM_CONFIG.electrum.host}:${ELECTRUM_CONFIG.electrum.port}`,
      sparkNetwork: "mainnet",
    };
  }
}

export const wdkService = new WdkService();
