import fs from "fs/promises";
import { Account, Talks } from "../../../shared/types";

export async function loadAccounts(): Promise<Account[]> {
  try {
    const rawData = await fs.readFile("./data/accounts.json", "utf-8");
    return JSON.parse(rawData) as Account[];
  } catch (error) {
    console.error("ファイル読み込みエラー:", error);
    return [];
  }
}

export async function findAccountByName(name: string): Promise<Account | null> {
  try {
    const accounts: Account[] = await loadAccounts();
    const account: Account | undefined = accounts.find(
      (account: Account) => account.name === name,
    );
    return account || null;
  } catch (error) {
    console.error("アカウント検索エラー:", error);
    return null;
  }
}

export async function saveAccounts(accounts: Account[]): Promise<void> {
  try {
    const data = JSON.stringify(accounts, null, 2);
    await fs.writeFile("./data/accounts.json", data, "utf-8");
  } catch (error) {
    console.error("ファイル書き込みエラー:", error);
  }
}

export async function loadAllTalks(): Promise<Talks> {
  try {
    const accounts: Account[] = await loadAccounts();
    const allTalks = accounts.reduce((acc, account) => {
      acc[account.name] = account.talks || [];
      return acc;
    }, {} as Talks);
    return allTalks;
  } catch (error) {
    console.error("全トーク読み込みエラー:", error);
    return {};
  }
}

export async function loadTalks(accountName: string): Promise<string[]> {
  try {
    const accounts: Account[] = await loadAccounts();
    const account: Account | undefined = accounts.find(
      (accountHere: Account) => accountHere.name === accountName,
    );
    return account ? account.talks : [];
  } catch (error) {
    console.error("トーク読み込みエラー:", error);
    return [];
  }
}
