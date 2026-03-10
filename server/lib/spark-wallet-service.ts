import { WdkService } from "./wdk-service";

export interface SparkBalanceData {
  balanceUsdt: string;
  balanceRaw: string;
  address: string;
  network: string;
}

export interface SparkAddressData {
  address: string;
  network: string;
}

export interface SparkSendResult {
  txHash: string;
  fee: string;
  amount: string;
  toAddress: string;
}

export interface SparkQuoteResult {
  fee: string;
  feeUsdt: string;
  amount: string;
}

export class SparkWalletService {
  static async showBalance(mnemonic: string[]): Promise<SparkBalanceData> {
    const wdk = WdkService.createSparkWdk(mnemonic);

    try {
      const account = await wdk.getAccount("spark", 0);
      const address = await account.getAddress();

      let balanceRaw = "0";
      let balanceUsdt = "0.00";

      const usdtToken = WdkService.getSparkUsdtToken();
      if (usdtToken) {
        try {
          const tokenBalance = await (account as any).getTokenBalance(usdtToken);
          balanceRaw = tokenBalance?.toString() || "0";
          const numBalance = Number(balanceRaw) / 1e6;
          balanceUsdt = numBalance.toFixed(2);
        } catch (err) {
          console.log("Could not fetch USDT token balance on Spark:", err);
        }
      }

      return {
        balanceUsdt,
        balanceRaw,
        address: address || "",
        network: "spark",
      };
    } finally {
      wdk.dispose();
    }
  }

  static async showAddress(mnemonic: string[]): Promise<SparkAddressData> {
    const wdk = WdkService.createSparkWdk(mnemonic);

    try {
      const account = await wdk.getAccount("spark", 0);
      const address = await account.getAddress();

      return {
        address: address || "",
        network: "spark",
      };
    } finally {
      wdk.dispose();
    }
  }

  static isConfigured(): boolean {
    return WdkService.isSparkConfigured();
  }

  static async quoteSendUsdt(
    mnemonic: string[],
    toAddress: string,
    amountUsdt: string
  ): Promise<SparkQuoteResult> {
    if (!WdkService.isSparkConfigured()) {
      throw new Error("SPARK_USDT_TOKEN_ID not configured");
    }

    if (!toAddress || toAddress.length < 10) {
      throw new Error("Invalid Spark address");
    }

    const numAmount = parseFloat(amountUsdt);
    if (isNaN(numAmount) || numAmount <= 0) {
      throw new Error("Invalid amount");
    }

    return {
      fee: "0",
      feeUsdt: "0.00",
      amount: amountUsdt,
    };
  }

  static async sendUsdt(
    mnemonic: string[],
    toAddress: string,
    amountUsdt: string
  ): Promise<SparkSendResult> {
    if (!WdkService.isSparkConfigured()) {
      throw new Error("SPARK_USDT_TOKEN_ID not configured");
    }

    const wdk = WdkService.createSparkWdk(mnemonic);

    try {
      const account = await wdk.getAccount("spark", 0);
      const amountRaw = BigInt(Math.floor(parseFloat(amountUsdt) * 1e6));

      const txId = await (account as any).transferTokens({
        token: WdkService.getSparkUsdtToken(),
        amount: amountRaw,
        receiverSparkAddress: toAddress,
      });

      return {
        txHash: typeof txId === "string" ? txId : txId?.toString() || "",
        fee: "0",
        amount: amountUsdt,
        toAddress,
      };
    } finally {
      wdk.dispose();
    }
  }

  static async showBtcBalance(mnemonic: string[]): Promise<{ balanceSats: string; address: string }> {
    const wdk = WdkService.createSparkWdk(mnemonic);

    try {
      const account = await wdk.getAccount("spark", 0);
      const balance = await account.getBalance();
      const address = await account.getAddress();

      return {
        balanceSats: balance.toString(),
        address: address || "",
      };
    } finally {
      wdk.dispose();
    }
  }
}
