import WalletManagerBtc from "@tetherto/wdk-wallet-btc";
import { WdkService } from "./wdk-service";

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

export interface BtcSendResult {
  txHash: string;
  feeSats: string;
  amountSats: string;
  toAddress: string;
}

export interface BtcQuoteResult {
  feeSats: string;
  totalSats: string;
  amountSats: string;
}

export class BtcWalletService {
  static async showBalance(mnemonic: string[]): Promise<BtcBalanceResult> {
    const wdk = WdkService.createBtcWdk(mnemonic);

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
    const wdk = WdkService.createBtcWdk(mnemonic);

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
    const electrumConfig = WdkService.getElectrumConfig();
    const btcManager = new WalletManagerBtc(mnemonic.join(" "), {
      electrum: { host: electrumConfig.host, port: electrumConfig.port },
      network: electrumConfig.network,
    } as any);

    try {
      const feeRates = await btcManager.getFeeRates();

      const estimatedVbytes = 140;
      const normalRate = Number(feeRates.normal);
      const normalFee = Math.ceil(normalRate * estimatedVbytes);

      return {
        feeSats: normalFee.toString(),
        feeRateSatVb: normalRate.toString(),
        estimatedSize: estimatedVbytes,
        priority: "normal",
      };
    } finally {
      btcManager.dispose();
    }
  }

  static async getAllFeeRates(mnemonic: string[]): Promise<{
    slow: BtcFeeEstimate;
    normal: BtcFeeEstimate;
    fast: BtcFeeEstimate;
  }> {
    const electrumConfig = WdkService.getElectrumConfig();
    const btcManager = new WalletManagerBtc(mnemonic.join(" "), {
      electrum: { host: electrumConfig.host, port: electrumConfig.port },
      network: electrumConfig.network,
    } as any);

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
    return WdkService.getElectrumConfig();
  }

  static async quoteSend(
    mnemonic: string[],
    toAddress: string,
    amountSats: number
  ): Promise<BtcQuoteResult> {
    const wdk = WdkService.createBtcWdk(mnemonic);

    try {
      const account = await wdk.getAccount("bitcoin", 0);
      const quote = await account.quoteSendTransaction({
        to: toAddress,
        value: BigInt(amountSats),
      });

      const feeSats = quote.fee.toString();
      const totalSats = (amountSats + Number(quote.fee)).toString();

      return {
        feeSats,
        totalSats,
        amountSats: amountSats.toString(),
      };
    } finally {
      wdk.dispose();
    }
  }

  static async sendTransaction(
    mnemonic: string[],
    toAddress: string,
    amountSats: number
  ): Promise<BtcSendResult> {
    const wdk = WdkService.createBtcWdk(mnemonic);

    try {
      const account = await wdk.getAccount("bitcoin", 0);
      const result = await account.sendTransaction({
        to: toAddress,
        value: BigInt(amountSats),
      });

      return {
        txHash: result.hash,
        feeSats: result.fee.toString(),
        amountSats: amountSats.toString(),
        toAddress,
      };
    } finally {
      wdk.dispose();
    }
  }
}
