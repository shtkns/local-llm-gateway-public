import express, { Request, Response } from "express";

import { Account, Talks } from "../../../shared/types";
import {
  loadAccounts,
  loadAllTalks,
  loadTalks,
  saveAccounts,
} from "../utils/functions";

const router = express.Router();

router
  .route("/")
  // 0.1. 全てのトークの取得
  .get(async (req: Request, res: Response) => {
    try {
      const allTalks: Talks = await loadAllTalks();
      res.json(allTalks);
    } catch (error) {
      console.error("全トークの取得エラー:", error);
      res.status(500).json({ error: "トークの取得中にエラーが発生しました。" });
    }
  });

router
  .route("/:accountName")
  // 1. トーク一覧の取得
  .get(async (req: Request, res: Response) => {
    try {
      const accountName = req.params.accountName as string;
      const talks: string[] = await loadTalks(accountName);
      res.json(talks);
    } catch (error) {
      console.error("トークン一覧の取得エラー:", error);
      res.status(500).json({ error: "トークの取得中にエラーが発生しました。" });
    }
  })
  // 2. 新しいトークの作成
  .post(async (req: Request, res: Response) => {
    try {
      const accountName: string = req.params.accountName as string;
      const newTalk: string = req.body.title;
      const talks: string[] = await loadTalks(accountName);

      if (talks.includes(newTalk)) {
        console.log("同じ名前のトークが既に存在します。");
        return res
          .status(400)
          .json({ error: "同じ名前のトークが既に存在します。" });
      }

      talks.push(newTalk);
      const allAccounts: Account[] = await loadAccounts();
      const accountIndex: number = allAccounts.findIndex(
        (accountHere: Account) => accountHere.name === accountName,
      );
      if (accountIndex !== -1) {
        allAccounts[accountIndex].talks = talks;
        await saveAccounts(allAccounts);
      }
      res.status(201).json(talks);
    } catch (error) {
      console.error("トークの作成エラー:", error);
      res.status(500).json({ error: "トークの作成中にエラーが発生しました。" });
    }
  });

router
  .route("/:accountName/:talk")
  // 3. トークの改名
  .put(async (req: Request, res: Response) => {
    try {
      const accountName = req.params.accountName as string;
      const talk = req.params.talk as string;
      const updatedTalk: string = req.body.title;
      const talks: string[] = await loadTalks(accountName);

      if (talks.includes(updatedTalk)) {
        console.log("同じ名前のトークが既に存在します。");
        return res
          .status(400)
          .json({ error: "同じ名前のトークが既に存在します。" });
      }

      const newTalks: string[] = talks.map((talkHere: string) =>
        talk === talkHere ? updatedTalk : talkHere,
      );

      const allAccounts: Account[] = await loadAccounts();
      const accountIndex: number = allAccounts.findIndex(
        (accountHere: Account) => accountHere.name === accountName,
      );
      if (accountIndex !== -1) {
        allAccounts[accountIndex].talks = newTalks;

        if (allAccounts[accountIndex].activeTalk === talk) {
          allAccounts[accountIndex].activeTalk = updatedTalk;
        }

        await saveAccounts(allAccounts);
      }
      res.json(newTalks);
    } catch (error) {
      console.error("トークの更新エラー:", error);
      res.status(500).json({ error: "トークの更新中にエラーが発生しました。" });
    }
  })
  // 4. トークの削除
  .delete(async (req: Request, res: Response) => {
    try {
      const accountName = req.params.accountName as string;
      const talk = req.params.talk as string;
      const talks: string[] = await loadTalks(accountName);
      const newTalks: string[] = talks.filter(
        (talkHere: string) => talk !== talkHere,
      );

      if (talks.length <= 1) {
        console.log("最後のトークは削除できません。");
        return res
          .status(400)
          .json({ error: "最後のトークは削除できません。" });
      }

      const allAccounts: Account[] = await loadAccounts();
      const accountIndex: number = allAccounts.findIndex(
        (accountHere: Account) => accountHere.name === accountName,
      );

      if (accountIndex !== -1) {
        allAccounts[accountIndex].talks = newTalks;
        const activeTalk: string = allAccounts[accountIndex].activeTalk;
        if (activeTalk === talk) {
          allAccounts[accountIndex].activeTalk = newTalks[newTalks.length - 1];
        }
        await saveAccounts(allAccounts);
      }
      res.json(newTalks);
    } catch (error) {
      console.error("トークの削除エラー:", error);
      res.status(500).json({ error: "トークの削除中にエラーが発生しました。" });
    }
  });

export default router;
