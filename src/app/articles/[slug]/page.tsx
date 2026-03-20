import { notFound } from "next/navigation";
import Link from "next/link";
import { getArticleBySlug, getAllArticles } from "@/data/articles";
import { getCategoryBySlug } from "@/data/categories";
import ShareScopeLabel from "@/components/ShareScopeLabel";
import TagList from "@/components/TagList";
import ShareButton from "@/components/ShareButton";
import CopyButton from "@/components/CopyButton";
import AIEditPanel from "@/components/AIEditPanel";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.summary,
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) notFound();

  const category = getCategoryBySlug(article.category);
  const relatedArticles = (
    await Promise.all(article.relatedSlugs.map((s) => getArticleBySlug(s)))
  ).filter(Boolean);

  return (
    <article className="max-w-3xl mx-auto">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1 text-sm text-gray-400 mb-4 print:hidden">
        <Link href="/" className="hover:text-gray-600">
          ホーム
        </Link>
        <span>/</span>
        {category && (
          <>
            <Link
              href={`/categories/${category.slug}`}
              className="hover:text-gray-600"
            >
              {category.name}
            </Link>
            <span>/</span>
          </>
        )}
        <span className="text-gray-600 truncate">{article.title}</span>
      </nav>

      {/* Header */}
      <header className="mb-8">
        <div className="flex items-start justify-between gap-3 mb-3">
          <h1 className="text-2xl font-bold text-gray-900">{article.title}</h1>
          <ShareScopeLabel scope={article.shareScope} />
        </div>
        <p className="text-gray-500 mb-3">{article.summary}</p>
        <div className="flex items-center gap-3 flex-wrap">
          <TagList tags={article.tags} linked />
          <ShareButton />
        </div>
        <div className="text-xs text-gray-400 mt-3">
          更新日: {article.updatedAt}
        </div>
      </header>

      {/* Use Case */}
      <section className="mb-8">
        <h2 className="text-lg font-semibold text-gray-800 mb-2 flex items-center gap-2">
          <span className="text-blue-500">💡</span>
          利用シーン
        </h2>
        <p className="text-sm text-gray-600 bg-blue-50 border border-blue-100 rounded-lg p-4">
          {article.useCase}
        </p>
      </section>

      {/* Steps */}
      <section className="mb-8">
        <h2 className="text-lg font-semibold text-gray-800 mb-2 flex items-center gap-2">
          <span className="text-blue-500">📝</span>
          手順
        </h2>
        <ol className="space-y-2">
          {article.steps.map((step, i) => (
            <li key={i} className="flex gap-3 text-sm text-gray-700">
              <span className="flex-shrink-0 w-6 h-6 flex items-center justify-center bg-blue-100 text-blue-700 rounded-full text-xs font-medium">
                {i + 1}
              </span>
              <span className="pt-0.5">{step}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* Template */}
      {article.template && (
        <section className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
              <span className="text-blue-500">📋</span>
              コピペ用テンプレート
            </h2>
            <CopyButton text={article.template} />
          </div>
          <pre className="bg-gray-900 text-gray-100 text-sm rounded-lg p-4 overflow-x-auto whitespace-pre-wrap">
            {article.template}
          </pre>
        </section>
      )}

      {/* Cautions */}
      {article.cautions.length > 0 && (
        <section className="mb-8">
          <h2 className="text-lg font-semibold text-gray-800 mb-2 flex items-center gap-2">
            <span className="text-amber-500">⚠️</span>
            注意点
          </h2>
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 space-y-2">
            {article.cautions.map((caution, i) => (
              <div key={i} className="flex gap-2 text-sm text-amber-800">
                <span className="shrink-0">•</span>
                <span>{caution}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Related Articles */}
      {relatedArticles.length > 0 && (
        <section className="mb-8 print:hidden">
          <h2 className="text-lg font-semibold text-gray-800 mb-2 flex items-center gap-2">
            <span className="text-blue-500">🔗</span>
            関連記事
          </h2>
          <div className="space-y-2">
            {relatedArticles.map(
              (related) =>
                related && (
                  <Link
                    key={related.slug}
                    href={`/articles/${related.slug}`}
                    className="block p-3 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-700">
                        {related.title}
                      </span>
                      <ShareScopeLabel scope={related.shareScope} />
                    </div>
                  </Link>
                )
            )}
          </div>
        </section>
      )}

      {/* AI Edit Panel */}
      <section className="mb-8">
        <AIEditPanel slug={article.slug} />
      </section>
    </article>
  );
}
