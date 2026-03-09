import { pgTable, text, varchar, boolean, timestamp, real, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id", { length: 36 }).primaryKey(),
  encryptedMnemonic: text("encrypted_mnemonic").notNull(),
  hasBackedUp: boolean("has_backed_up").default(false),
  preferredCurrency: text("preferred_currency").default("MXN"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertUserSchema = createInsertSchema(users).omit({
  createdAt: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export type WalletType = "btc_savings" | "usdt_savings" | "btc_spending" | "lightning_usdt";

export interface WalletBalance {
  type: WalletType;
  name: string;
  description: string;
  balance: string;
  balanceMxn: string;
  address: string;
  network: "bitcoin" | "liquid" | "lightning" | "spark";
  icon: "bitcoin" | "usdt" | "lightning";
}

export interface PriceData {
  btcMxn: number;
  usdtMxn: number;
  lastUpdated: string;
}

export interface Transaction {
  id: string;
  walletType: WalletType;
  type: "send" | "receive";
  amount: string;
  currency: "BTC" | "USDT";
  amountMxn: string;
  address: string;
  status: "pending" | "confirmed" | "failed";
  timestamp: string;
  txHash?: string;
}

export interface WalletState {
  isInitialized: boolean;
  hasBackedUp: boolean;
  mnemonic?: string[];
  wallets: WalletBalance[];
  transactions: Transaction[];
  prices: PriceData | null;
}

export const mnemonicSchema = z.object({
  mnemonic: z.array(z.string()).length(12),
});

export const sendTransactionSchema = z.object({
  walletType: z.enum(["btc_savings", "usdt_savings", "btc_spending", "lightning_usdt"]),
  toAddress: z.string().min(1),
  amount: z.string().min(1),
});

export type SendTransactionInput = z.infer<typeof sendTransactionSchema>;
