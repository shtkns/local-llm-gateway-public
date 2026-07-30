# API仕様書

このドキュメントは、local-llm-gatewayバックエンドのAPIエンドポイントの概要を説明します。

## ベースURL

`http://localhost:3001`

---

## Chat API

LLMとのチャット対話を処理します。

### `POST /api/chat`

チャットのメッセージ履歴をOllama APIに送信し、レスポンスを受け取ります。

- **リクエストボディ:**

  ```json
  {
    "messages": [
      {
        "role": "user",
        "content": "空はなぜ青いのですか？",
        "accountName": "Kansei"
      }
    ],
    "model": "gemma2"
  }
  ```

- **レスポンスボディ (成功時):**

  ```json
  {
    "role": "assistant",
    "content": "空が青く見えるのは、レイリー散乱という現象によるものです...",
    "accountName": "Kansei"
  }
  ```

- **レスポンスボディ (エラー時):**

  ```json
  {
    "error": "エラーメッセージの詳細"
  }
  ```

---

## Accounts API

ユーザーアカウントを管理します。

### `GET /api/accounts`

すべてのアカウントのリストを取得します。

- **レスポンスボディ (成功時):**

  ```json
  [
    {
      "name": "Kansei",
      "password": "1234",
      "talks": ["talk1", "talk2"],
      "activeTalk": "__new"
    },
    {
      "name": "Yoko",
      "password": "5678",
      "talks": ["talk3", "talk4"],
      "activeTalk": "talk4"
    }
  ]
  ```

### `POST /api/accounts`

新しいアカウントを作成します。

- **リクエストボディ:**

  ```json
  {
    "name": "new_test",
    "password": "new_password",
    "talks": ["newTalk1", "newTalk2"],
    "activeTalk": "new Talk3"
  }
  ```

- **レスポンスボディ (成功時):**
  更新されたすべてのアカウントのリストを返します。

  ```json
  [
    {
      "name": "Kansei",
      "password": "1234",
      "talks": ["talk1", "talk2"],
      "activeTalk": "__new"
    },
    {
      "name": "Yoko",
      "password": "5678",
      "talks": ["talk3", "talk4"],
      "activeTalk": "talk4"
    },
    {
      "name": "new_test",
      "password": "new_password",
      "talks": ["newTalk1", "newTalk2"],
      "activeTalk": "new Talk3"
    }
  ]
  ```

### `GET /api/accounts/:accountName`

名前を指定して単一のアカウントを取得します。

- **URLパラメータ:**
  - `accountName` (string): 取得するアカウントの名前。
- **レスポンスボディ (成功時):**

  ```json
  {
    "name": "Kansei",
    "password": "1234",
    "talks": ["talk1", "talk2"],
    "activeTalk": "__new"
  }
  ```

### `PUT /api/accounts/:accountName`

既存のアカウントを更新します。

- **URLパラメータ:**
  - `accountName` (string): 更新するアカウントの名前。
- **リクエストボディ:**
  更新情報を含む完全なアカウントオブジェクト。

  ```json
  {
    "name": "test2",
    "password": "new_password",
    "talks": ["testTalk1", "testTalks2"],
    "activeTalk": ""
  }
  ```

- **レスポンスボディ (成功時):**
  更新されたすべてのアカウントのリストを返します。

### `DELETE /api/accounts/:accountName`

名前を指定してアカウントを削除します。

- **URLパラメータ:**
  - `accountName` (string): 削除するアカウントの名前。
- **レスポンスボディ (成功時):**
  更新されたすべてのアカウントのリストを返します。

---

### `GET /api/accounts/:accountName/activeTalk`

名前を指定してアカウントのactive talkを取得します。

- **URLパラメータ:**
  - `accountName` (string): アカウントの名前。
- **レスポンスボディ (成功時):**
  アカウントのactive talkの名前を返します。

  "talk4"

---

### `PUT /api/accounts/:accountName/activeTalk`

名前を指定してアカウントのactive talkを更新します。

- **URLパラメータ:**
  - `accountName` (string): アカウントの名前。
- **リクエストボディ:**
  更新するactive talkの名前を含むオブジェクト。

  {
  "activeTalk": "new Talk3"
  }

- **レスポンスボディ (成功時):**
  activeTalkを返す。

  "new Talk3"

---

## Talks API

アカウント内のトークセッションを管理します。

### `GET /api/talks`

すべてのアカウントのすべてのトークを、アカウント名でグループ化して取得します。

- **レスポンスボディ (成功時):**

  ```json
  {
    "Kansei": ["talk1", "talk2"],
    "Yoko": ["chat-a"]
  }
  ```

### `GET /api/talks/:accountName`

特定のアカウントのトークリストを取得します。

- **URLパラメータ:**
  - `accountName` (string): アカウントの名前。
- **レスポンスボディ (成功時):**

  ```json
  ["talk1", "talk2"]
  ```

### `POST /api/talks/:accountName`

特定のアカウントに新しいトークを作成します。

- **URLパラメータ:**
  - `accountName` (string): アカウントの名前。
- **リクエストボディ:**

  ```json
  {
    "title": "new_talk"
  }
  ```

- **レスポンスボディ (成功時):**
  指定されたアカウントの更新されたトークリストを返します。

  ```json
  ["talk1", "talk2", "new_talk"]
  ```

### `PUT /api/talks/:accountName/:talk`

特定のアカウントのトーク名を変更します。

- **URLパラメータ:**
  - `accountName` (string): アカウントの名前。
  - `talk` (string): 名前を変更する現在のトーク名。
- **リクエストボディ:**

  ```json
  {
    "title": "renamed_talk"
  }
  ```

- **レスポンスボディ (成功時):**
  指定されたアカウントの更新されたトークリストを返します。

  ```json
  ["renamed_talk", "talk2"]
  ```

### `DELETE /api/talks/:accountName/:talk`

特定のアカウントのトークを削除します。

- **URLパラメータ:**
  - `accountName` (string): アカウントの名前。
  - `talk` (string): 削除するトークの名前。
- **レスポンスボディ (成功時):**
  指定されたアカウントの更新されたトークリストを返します。

  ```json
  ["talk2"]
  ```
