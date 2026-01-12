import WDK from "@tetherto/wdk";
import WalletManagerBtc from "@tetherto/wdk-wallet-btc";

const ELECTRUM_CONFIG = {
  electrum: {
    host: process.env.ELECTRUM_SERVER || "electrum.blockstream.info",
    port: parseInt(process.env.ELECTRUM_PORT || "50001"),
  },
  network: "bitcoin" as const,
};

export interface BtcBalanceResult {
  balanceSats: string;
  balanceBtc: string;
  address: string;
}

export interface BtcAddressResult {
  address: string;
  derivationPath: string;
  type: "segwit";
}

export interface BtcFeeEstimate {
  feeSats: string;
  feeRateSatVb: string;
  estimatedSize: number;
  priority: "normal" | "fast" | "slow";
}

export class BtcWalletService {
  private static createWdk(mnemonic: string[]) {
    const seedPhrase = mnemonic.join(" ");
    const wdk = new WDK(seedPhrase);
    wdk.registerWallet("bitcoin", WalletManagerBtc as any, ELECTRUM_CONFIG);
    return wdk;
  }

  static async showBalance(mnemonic: string[]): Promise<BtcBalanceResult> {
    const wdk = this.createWdk(mnemonic);
    
    try {
      const account = await wdk.getAccount("bitcoin", 0);
      const balanceBigInt = await account.getBalance();
      const address = await account.getAddress();
      
      const balanceSats = balanceBigInt.toString();
      const balanceNum = Number(balanceBigInt);
      const balanceBtc = (balanceNum / 100000000).toFixed(8);
      
      return {
        balanceSats,
        balanceBtc,
        address: address || "",
      };
    } finally {
      wdk.dispose();
    }
  }

  static async showReceiveAddress(mnemonic: string[]): Promise<BtcAddressResult> {
    const wdk = this.createWdk(mnemonic);
    
    try {
      const account = await wdk.getAccount("bitcoin", 0);
      const address = await account.getAddress();
      
      return {
        address: address || "",
        derivationPath: "m/84'/0'/0'/0/0",
        type: "segwit",
      };
    } finally {
      wdk.dispose();
    }
  }

  static async estimateFee(
    mnemonic: string[],
    toAddress: string,
    amountSats: number
  ): Promise<BtcFeeEstimate> {
    const wdk = this.createWdk(mnemonic);
    
    try {
      const btcManager = new WalletManagerBtc(mnemonic.join(" "), ELECTRUM_CONFIG as any);
      const feeRates = await btcManager.getFeeRates();
      
      const estimatedVbytes = 140;
      const normalRate = Number(feeRates.normal);
      const normalFee = Math.ceil(normalRate * estimatedVbytes);
      
      btcManager.dispose();
      
      return {
        feeSats: normalFee.toString(),
        feeRateSatVb: normalRate.toString(),
        estimatedSize: estimatedVbytes,
        priority: "normal",
      };
    } finally {
      wdk.dispose();
    }
  }

  static async getAllFeeRates(mnemonic: string[]): Promise<{
    slow: BtcFeeEstimate;
    normal: BtcFeeEstimate;
    fast: BtcFeeEstimate;
  }> {
    const btcManager = new WalletManagerBtc(mnemonic.join(" "), ELECTRUM_CONFIG as any);
    
    try {
      const feeRates = await btcManager.getFeeRates();
      const estimatedVbytes = 140;
      
      const normalRate = Number(feeRates.normal);
      const fastRate = Number(feeRates.fast);
      const slowRate = normalRate * 0.5;
      
      return {
        slow: {
          feeSats: Math.ceil(slowRate * estimatedVbytes).toString(),
          feeRateSatVb: slowRate.toFixed(1),
          estimatedSize: estimatedVbytes,
          priority: "slow",
        },
        normal: {
          feeSats: Math.ceil(normalRate * estimatedVbytes).toString(),
          feeRateSatVb: normalRate.toString(),
          estimatedSize: estimatedVbytes,
          priority: "normal",
        },
        fast: {
          feeSats: Math.ceil(fastRate * estimatedVbytes).toString(),
          feeRateSatVb: fastRate.toString(),
          estimatedSize: estimatedVbytes,
          priority: "fast",
        },
      };
    } finally {
      btcManager.dispose();
    }
  }

  static getElectrumConfig() {
    return {
      host: ELECTRUM_CONFIG.electrum.host,
      port: ELECTRUM_CONFIG.electrum.port,
      network: ELECTRUM_CONFIG.network,
    };
  }
}
