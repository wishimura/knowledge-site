import Link from "next/link";
import { Article } from "@/types/article";
import ShareScopeLabel from "./ShareScopeLabel";
import TagList from "./TagList";

export default function ArticleCard({ article }: { article: Article }) {
  return (
    <Link
      href={`/articles/${article.slug}`}
      className="block p-4 bg-white border border-gray-200 rounded-lg hover:shadow-md hover:border-gray-300 transition-all"
    >
      <div className="flex items-start justify-between gap-2 mb-2">
        <h3 className="text-base font-semibold text-gray-800 line-clamp-2">
          {article.title}
        </h3>
        <ShareScopeLabel scope={article.shareScope} />
      </div>
      <p className="text-sm text-gray-500 mb-3 line-clamp-2">
        {article.summary}
      </p>
      <TagList tags={article.tags} />
    </Link>
  );
}
