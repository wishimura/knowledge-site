import { Suspense } from "react";
import SearchResults from "./SearchResults";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "検索結果",
};

export default function SearchPage() {
  return (
    <div className="max-w-4xl mx-auto">
      <Suspense fallback={<p className="text-gray-400 text-sm">読み込み中...</p>}>
        <SearchResults />
      </Suspense>
    </div>
  );
}
