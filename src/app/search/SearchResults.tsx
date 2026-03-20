"use client";

import { useSearchParams } from "next/navigation";
import { useState, useEffect } from "react";
import { Article } from "@/types/article";
import ArticleCard from "@/components/ArticleCard";

export default function SearchResults() {
  const searchParams = useSearchParams();
  const q = searchParams.get("q") ?? "";
  const [results, setResults] = useState<Article[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!q) {
      setResults([]);
      return;
    }

    setLoading(true);
    fetch(`/api/search?q=${encodeURIComponent(q)}`)
      .then((res) => res.json())
      .then((data) => setResults(data.articles ?? []))
      .catch(() => setResults([]))
      .finally(() => setLoading(false));
  }, [q]);

  return (
    <>
      <h1 className="text-2xl font-bold text-gray-900 mb-1">検索結果</h1>
      <p className="text-sm text-gray-500 mb-6">
        {q ? (
          <>
            「<span className="font-medium text-gray-700">{q}</span>
            」の検索結果: {loading ? "検索中..." : `${results.length}件`}
          </>
        ) : (
          "検索キーワードを入力してください"
        )}
      </p>

      {results.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {results.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      ) : (
        q &&
        !loading && (
          <p className="text-gray-400 text-sm">
            該当する記事が見つかりませんでした。別のキーワードで検索してみてください。
          </p>
        )
      )}
    </>
  );
}
