import type { 
  User, 
  InsertUser, 
  WalletBalance, 
  Transaction, 
  PriceData 
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getWalletBalances(userId: string): Promise<WalletBalance[]>;
  updateWalletBalance(userId: string, walletType: string, balance: string): Promise<void>;
  
  getTransactions(userId: string): Promise<Transaction[]>;
  addTransaction(userId: string, transaction: Transaction): Promise<Transaction>;
  
  getPrices(): Promise<PriceData>;
  updatePrices(prices: PriceData): Promise<void>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private walletBalances: Map<string, WalletBalance[]>;
  private transactions: Map<string, Transaction[]>;
  private prices: PriceData;

  constructor() {
    this.users = new Map();
    this.walletBalances = new Map();
    this.transactions = new Map();
    this.prices = {
      btcMxn: 1850000,
      usdtMxn: 17.50,
      lastUpdated: new Date().toISOString(),
    };
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const user: User = { 
      ...insertUser, 
      createdAt: new Date(),
    };
    this.users.set(user.id, user);
    return user;
  }

  async getWalletBalances(userId: string): Promise<WalletBalance[]> {
    return this.walletBalances.get(userId) || [];
  }

  async updateWalletBalance(userId: string, walletType: string, balance: string): Promise<void> {
    const balances = this.walletBalances.get(userId) || [];
    const index = balances.findIndex(w => w.type === walletType);
    if (index >= 0) {
      balances[index].balance = balance;
      this.walletBalances.set(userId, balances);
    }
  }

  async getTransactions(userId: string): Promise<Transaction[]> {
    return this.transactions.get(userId) || [];
  }

  async addTransaction(userId: string, transaction: Transaction): Promise<Transaction> {
    const txs = this.transactions.get(userId) || [];
    txs.unshift(transaction);
    this.transactions.set(userId, txs);
    return transaction;
  }

  async getPrices(): Promise<PriceData> {
    return this.prices;
  }

  async updatePrices(prices: PriceData): Promise<void> {
    this.prices = prices;
  }
}

export const storage = new MemStorage();
