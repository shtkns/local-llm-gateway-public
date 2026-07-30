import express, { Request, Response } from "express";

import { Account } from "../../../shared/types";
import {
  findAccountByName,
  loadAccounts,
  saveAccounts,
} from "../utils/functions";

const router = express.Router();

router
  .route("/")
  // 1. アカウント一覧の取得
  .get(async (req: Request, res: Response) => {
    try {
      const accounts: Account[] = await loadAccounts();
      res.json(accounts);
    } catch (error) {
      console.error("アカウント一覧の取得エラー:", error);
      res
        .status(500)
        .json({ error: "アカウントの取得中にエラーが発生しました。" });
    }
  })
  // 2. 新しいアカウントの作成
  .post(async (req: Request, res: Response) => {
    try {
      const newAccount: Account = req.body;
      const accounts: Account[] = await loadAccounts();
      if (accounts.some((a: Account) => a.name === newAccount.name)) {
        console.log("アカウント名が既に存在します。");
        return res
          .status(400)
          .json({ error: "アカウント名が既に存在します。" });
      }

      accounts.push(newAccount);
      await saveAccounts(accounts);

      res.status(201).json(accounts);
    } catch (error) {
      console.error("アカウント作成エラー:", error);
      res
        .status(500)
        .json({ error: "アカウントの作成中にエラーが発生しました。" });
    }
  });

router
  .route("/:accountName")
  // 3. アカウントの取得（名前指定）
  .get(async (req: Request, res: Response) => {
    try {
      const accountName = req.params.accountName as string;
      const account: Account | null = await findAccountByName(accountName);
      if (account) {
        res.json(account);
      } else {
        console.log("アカウントが見つかりません。");
        res.status(404).json({ error: "アカウントが見つかりません。" });
      }
    } catch (error) {
      console.error("アカウント取得エラー:", error);
      res
        .status(500)
        .json({ error: "アカウントの取得中にエラーが発生しました。" });
    }
  })
  // 4. アカウントの更新
  .put(async (req: Request, res: Response) => {
    try {
      const accountName = req.params.accountName as string;
      const updatedAccount: Account = req.body;
      const accounts: Account[] = await loadAccounts();

      if (!accounts.some((a: Account) => a.name === accountName)) {
        console.log("アカウントが見つかりません。");
        return res.status(404).json({ error: "アカウントが見つかりません。" });
      }

      if (
        accounts.some(
          (a: Account) =>
            a.name === updatedAccount.name && a.name !== accountName,
        )
      ) {
        console.log("アカウント名が既に存在します。");
        return res
          .status(400)
          .json({ error: "アカウント名が既に存在します。" });
      }

      const newAccounts: Account[] = accounts.map((a: Account) =>
        a.name === accountName ? updatedAccount : a,
      );
      await saveAccounts(newAccounts);

      // res.json(updatedAccount);
      res.json(newAccounts);
    } catch (error) {
      console.error("アカウント更新エラー:", error);
      res
        .status(500)
        .json({ error: "アカウントの更新中にエラーが発生しました。" });
    }
  })
  // 5. アカウントの削除
  .delete(async (req: Request, res: Response) => {
    try {
      const accountName = req.params.accountName as string;
      const accounts: Account[] = await loadAccounts();
      const newAccounts: Account[] = accounts.filter(
        (a: Account) => a.name !== accountName,
      );
      await saveAccounts(newAccounts);

      res.json(newAccounts);
    } catch (error) {
      console.error("アカウント削除エラー:", error);
      res
        .status(500)
        .json({ error: "アカウントの削除中にエラーが発生しました。" });
    }
  });

router
  .route("/:accountName/activeTalk")
  // 6. active talkの取得
  .get(async (req: Request, res: Response) => {
    try {
      const account: Account | null = await findAccountByName(
        req.params.accountName as string,
      );
      if (!account) {
        console.log("アカウントが見つかりません。");
        return res.status(404).json({ error: "アカウントが見つかりません" });
      }
      res.json(account.activeTalk);
    } catch (error) {
      console.error("active talkの取得エラー:", error);
      res
        .status(500)
        .json({ error: "active talkの取得中にエラーが発生しました。" });
    }
  })
  // 7. active talkの更新
  .put(async (req: Request, res: Response) => {
    try {
      const account: Account | null = await findAccountByName(
        req.params.accountName as string,
      );
      if (!account) {
        console.log("アカウントが見つかりません。");
        return res.status(404).json({ error: "アカウントが見つかりません" });
      }
      const allAccounts: Account[] = await loadAccounts();
      account.activeTalk = req.body.activeTalk;
      const updatedAllAccounts: Account[] = allAccounts.map((a: Account) =>
        a.name === account.name ? account : a,
      );
      await saveAccounts(updatedAllAccounts);
      res.json(account.activeTalk);
    } catch (error) {
      console.error("active talkの更新エラー:", error);
      res
        .status(500)
        .json({ error: "active talkの更新中にエラーが発生しました。" });
    }
  });

export default router;
