import { Category } from "@/types/article";

export const categories: Category[] = [
  {
    slug: "client-request-templates",
    name: "クライアント依頼テンプレ",
    description: "クライアントへの各種依頼に使えるテンプレート集",
    icon: "📋",
  },
  {
    slug: "api-setup-guides",
    name: "API設定ガイド",
    description: "各種API・外部サービスの設定手順",
    icon: "🔌",
  },
  {
    slug: "dev-checklists",
    name: "開発チェックリスト",
    description: "開発・リリース時に確認すべき項目",
    icon: "✅",
  },
  {
    slug: "security",
    name: "セキュリティ",
    description: "セキュリティに関するガイドラインと確認事項",
    icon: "🔒",
  },
  {
    slug: "ai-review",
    name: "AIレビュー",
    description: "AI活用のレビュー観点やプロンプト集",
    icon: "🤖",
  },
  {
    slug: "project-operations",
    name: "プロジェクト運用",
    description: "プロジェクト管理・運用に関するテンプレートやガイド",
    icon: "📁",
  },
  {
    slug: "client-shared-materials",
    name: "クライアント共有資料",
    description: "クライアントに共有可能な資料・ドキュメント",
    icon: "📤",
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}
