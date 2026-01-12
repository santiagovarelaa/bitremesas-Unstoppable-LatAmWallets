import WDK from "@tetherto/wdk";
import WalletManagerEvm from "@tetherto/wdk-wallet-evm";

const POLYGON_USDT_CONTRACT = "0xc2132D05D31c914a87C6611C10748AEb04B58e8F";

export interface EvmBalanceData {
  balanceUsdt: string;
  balanceRaw: string;
  address: string;
  network: string;
}

export interface EvmAddressData {
  address: string;
  network: string;
}

export class EvmWalletService {
  private static getPolygonRpcUrl(): string {
    const alchemyKey = process.env.ALCHEMY_API_KEY;
    if (alchemyKey) {
      return `https://polygon-mainnet.g.alchemy.com/v2/${alchemyKey}`;
    }
    return "https://polygon-rpc.com";
  }

  private static createWdk(mnemonic: string[]): WDK {
    const seedPhrase = mnemonic.join(" ");
    const wdk = new WDK(seedPhrase);
    wdk.registerWallet("polygon", WalletManagerEvm as any, {
      provider: this.getPolygonRpcUrl(),
    });
    return wdk;
  }

  static async showBalance(mnemonic: string[]): Promise<EvmBalanceData> {
    const wdk = this.createWdk(mnemonic);

    try {
      const account = await wdk.getAccount("polygon", 0);
      const address = await account.getAddress();

      let balanceRaw = "0";
      let balanceUsdt = "0.00";

      try {
        const tokenBalance = await account.getTokenBalance(POLYGON_USDT_CONTRACT);
        balanceRaw = tokenBalance?.toString() || "0";
        const numBalance = Number(balanceRaw) / 1e6;
        balanceUsdt = numBalance.toFixed(2);
      } catch (err) {
        console.log("Could not fetch USDT balance, using 0:", err);
      }

      return {
        balanceUsdt,
        balanceRaw,
        address: address || "",
        network: "polygon",
      };
    } finally {
      wdk.dispose();
    }
  }

  static async showAddress(mnemonic: string[]): Promise<EvmAddressData> {
    const wdk = this.createWdk(mnemonic);

    try {
      const account = await wdk.getAccount("polygon", 0);
      const address = await account.getAddress();

      return {
        address: address || "",
        network: "polygon",
      };
    } finally {
      wdk.dispose();
    }
  }

  static isConfigured(): boolean {
    return !!process.env.ALCHEMY_API_KEY;
  }
}
