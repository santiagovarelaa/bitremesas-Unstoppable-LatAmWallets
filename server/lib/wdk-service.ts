import WDK from "@tetherto/wdk";

export interface WalletConfig {
  btcElectrumServer?: string;
  polygonRpcUrl?: string;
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
      polygonRpcUrl: process.env.ALCHEMY_API_KEY
        ? `https://polygon-mainnet.g.alchemy.com/v2/${process.env.ALCHEMY_API_KEY}`
        : "https://polygon-rpc.com",
      sparkNetwork: "mainnet",
    };
  }

  static getRequiredEnvVars(): { key: string; description: string; required: boolean }[] {
    return [
      {
        key: "ALCHEMY_API_KEY",
        description: "For Polygon/EVM USDT transactions - Get from alchemy.com",
        required: true,
      },
      {
        key: "ELECTRUM_SERVER", 
        description: "Bitcoin Electrum server (optional, uses default if not set)",
        required: false,
      },
    ];
  }
}

export const wdkService = new WdkService();
