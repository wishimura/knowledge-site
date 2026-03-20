import Link from "next/link";
import { categories } from "@/data/categories";
import { getPopularArticles } from "@/data/articles";
import ArticleCard from "@/components/ArticleCard";

export const dynamic = "force-dynamic";

export default async function Home() {
  const popular = await getPopularArticles();

  return (
    <div className="max-w-4xl mx-auto">
      {/* Hero */}
      <section className="mb-10">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
          社内ナレッジポータル
        </h1>
        <p className="text-gray-500">
          開発業務に必要なナレッジを整理しています。検索バーまたはカテゴリから目的の情報を探してください。
        </p>
      </section>

      {/* Categories */}
      <section className="mb-10">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">カテゴリ</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/categories/${cat.slug}`}
              className="flex items-start gap-3 p-4 bg-white border border-gray-200 rounded-lg hover:shadow-md hover:border-gray-300 transition-all"
            >
              <span className="text-2xl">{cat.icon}</span>
              <div>
                <div className="font-medium text-gray-800">{cat.name}</div>
                <div className="text-xs text-gray-400 mt-0.5">
                  {cat.description}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Popular Articles */}
      <section>
        <h2 className="text-lg font-semibold text-gray-800 mb-4">
          よく使う記事
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {popular.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      </section>
    </div>
  );
}
