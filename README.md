# ハムトーク

2000年代のガラケー風UIで、ドット絵ハムスターと会話・お世話ができるスマートフォン向けPWAです。会話と状態はすべてブラウザ内で動きます。

## 起動方法

Node.js 20以降で `npm install`、`npm run dev` を実行し、PCでは `http://localhost:3000` を開きます。同じWi-Fiのスマートフォンでは、起動時に表示される `Network` のURLを開いてください。本番確認は `npm run build` と `npm start` です。対応ブラウザでは「ホーム画面に追加」から追加できます。PowerShellでスクリプト実行が禁止されている環境では、同じnpm本体を `npm.cmd install`、`npm.cmd run dev` のように実行してください。

## ファイル構成

- `app/` — Next.js画面、PWAメタデータ、全体スタイル
- `components/HamsterGame.tsx` — ゲーム状態と操作
- `components/HamsterSprite.tsx` — PNGへ差し替え可能な表情表示
- `lib/conversation.ts` — キーワード会話エンジン
- `lib/game.ts` — 初期状態、時間経過、保存用処理
- `data/items.ts` — ごはん・おもちゃの定義
- `types/game.ts` — ゲームデータの型
- `public/manifest.json` — PWAマニフェスト

## 保存とAI接続

初回設定、履歴、各ステータス、所持品、最近の行動は `localStorage` の `ham-talk-state-v1` に保存します。AI接続時は `lib/conversation.ts` の `replyTo` をAPI Route呼び出しへ置き換えます。APIキーはクライアントへ置かず、`app/api/chat/route.ts` などサーバー側で管理してください。

## GitHub Pagesで公開

公開リポジトリの `main` ブランチへプッシュすると、GitHub Actionsが静的サイトを作成してPagesへ公開します。リポジトリの Settings → Pages → Source は「GitHub Actions」を選択してください。リポジトリ名に応じたパスはビルド時に自動設定されます。
