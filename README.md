# 社内ナレッジポータル

開発業務に必要なナレッジを整理し、すばやく情報を見つけるためのポータルサイトです。

## 技術スタック

- **Next.js 16** (App Router)
- **TypeScript**
- **Tailwind CSS v4**

## ローカル開発

```bash
# 依存パッケージのインストール
npm install

# 開発サーバーの起動
npm run dev
```

ブラウザで http://localhost:3000 を開いてください。

## ビルド

```bash
npm run build
npm start
```

## Vercel へのデプロイ

### 方法1: GitHub連携（推奨）

1. このリポジトリをGitHubにプッシュする
2. [Vercel](https://vercel.com) にログインし「New Project」を選択
3. GitHubリポジトリをインポート
4. 設定はデフォルトのままで「Deploy」をクリック

### 方法2: Vercel CLI

```bash
npm i -g vercel
vercel
```

## プロジェクト構成

```
src/
├── app/                  # Next.js App Router ページ
│   ├── articles/[slug]/  # 記事詳細ページ
│   ├── categories/[slug]/# カテゴリページ
│   ├── search/           # 検索ページ
│   ├── shared/           # 社外共有可の記事一覧
│   ├── layout.tsx        # 共通レイアウト
│   ├── page.tsx          # トップページ
│   └── not-found.tsx     # 404ページ
├── components/           # 共通コンポーネント
├── data/                 # 記事・カテゴリデータ
└── types/                # TypeScript 型定義
```

## 記事の追加方法

`src/data/articles.ts` の `articles` 配列に新しいオブジェクトを追加してください。

```typescript
{
  slug: "your-article-slug",
  title: "記事タイトル",
  summary: "記事の概要",
  category: "カテゴリのslug",
  tags: ["タグ1", "タグ2"],
  shareScope: "internal" | "external",
  popular: false,
  useCase: "利用シーン",
  steps: ["手順1", "手順2"],
  template: "コピペ用テンプレート（任意）",
  cautions: ["注意点1"],
  relatedSlugs: ["関連記事のslug"],
  createdAt: "2025-01-01",
  updatedAt: "2025-01-01",
}
```

## 将来の拡張

記事データは `src/data/articles.ts` に集約されています。CMS や外部 DB に切り替える場合は、このファイルのデータ取得関数を差し替えるだけで対応できます。
