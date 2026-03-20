import { getExternalArticles } from "@/data/articles";
import ArticleCard from "@/components/ArticleCard";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "社外共有可の記事",
  description: "クライアントに共有可能な記事の一覧です。",
};

export default async function SharedPage() {
  const externalArticles = await getExternalArticles();

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-1">
          社外共有可の記事
        </h1>
        <p className="text-sm text-gray-500">
          クライアントに共有可能な記事の一覧です。{externalArticles.length}件
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {externalArticles.map((article) => (
          <ArticleCard key={article.slug} article={article} />
        ))}
      </div>
    </div>
  );
}
