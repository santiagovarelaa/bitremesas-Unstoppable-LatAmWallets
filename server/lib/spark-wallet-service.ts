import WDK from "@tetherto/wdk";
import WalletManagerSpark from "@tetherto/wdk-wallet-spark";

const SPARK_USDT_TOKEN = process.env.SPARK_USDT_TOKEN_ID || "";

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
  private static createWdk(mnemonic: string[]): WDK {
    const seedPhrase = mnemonic.join(" ");
    const wdk = new WDK(seedPhrase);
    wdk.registerWallet("spark", WalletManagerSpark as any, {
      network: "MAINNET",
    });
    return wdk;
  }

  static async showBalance(mnemonic: string[]): Promise<SparkBalanceData> {
    const wdk = this.createWdk(mnemonic);

    try {
      const account = await wdk.getAccount("spark", 0);
      const address = await account.getAddress();

      let balanceRaw = "0";
      let balanceUsdt = "0.00";

      if (SPARK_USDT_TOKEN) {
        try {
          const tokenBalance = await account.getTokenBalance(SPARK_USDT_TOKEN);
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
    const wdk = this.createWdk(mnemonic);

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
    return !!SPARK_USDT_TOKEN;
  }

  static async quoteSendUsdt(
    mnemonic: string[],
    toAddress: string,
    amountUsdt: string
  ): Promise<SparkQuoteResult> {
    if (!SPARK_USDT_TOKEN) {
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
    if (!SPARK_USDT_TOKEN) {
      throw new Error("SPARK_USDT_TOKEN_ID not configured");
    }

    const wdk = this.createWdk(mnemonic);

    try {
      const account = await wdk.getAccount("spark", 0);
      const amountRaw = BigInt(Math.floor(parseFloat(amountUsdt) * 1e6));

      const txId = await (account as any).transferTokens({
        token: SPARK_USDT_TOKEN,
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
    const wdk = this.createWdk(mnemonic);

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
