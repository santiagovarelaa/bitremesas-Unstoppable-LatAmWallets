import WDK from "@tetherto/wdk";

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

  static getDefaultConfig(): WalletConfig {
    return {
      btcElectrumServer: process.env.ELECTRUM_SERVER || "electrum.blockstream.info:50001",
      sparkNetwork: "mainnet",
    };
  }

  static getRequiredEnvVars(): { key: string; description: string; required: boolean }[] {
    return [
      {
        key: "ELECTRUM_SERVER", 
        description: "Bitcoin Electrum server (optional, uses default if not set)",
        required: false,
      },
      {
        key: "SPARK_USDT_TOKEN_ID",
        description: "USDT token identifier on Spark/Liquid network",
        required: false,
      },
    ];
  }
}

export const wdkService = new WdkService();
