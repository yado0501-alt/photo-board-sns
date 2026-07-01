# 画像掲示板SNS

画像をタイトル・概要説明とともに投稿し、スレッド形式でコメント（画像添付可）できるシンプルなSNSです。

## 主な機能

- 画像 + タイトル + 概要説明の投稿
- 投稿一覧（フィード）表示
- スレッド形式のコメント・返信（無制限にネスト可能）
- コメント・返信への画像添付
- ログイン不要、投稿・コメント時にニックネームを入力するだけ

## 技術スタック

- Next.js (App Router) + TypeScript
- Prisma + SQLite
- 画像はローカルの `public/uploads/` に保存

## セットアップ

```bash
npm install
cp .env.example .env
npx prisma migrate dev
npm run dev
```

`http://localhost:3000` にアクセスしてください。
