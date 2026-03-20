import { Article } from "@/types/article";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";

// Supabase row → Article 型変換
function toArticle(row: Record<string, unknown>): Article {
  return {
    slug: row.slug as string,
    title: row.title as string,
    summary: row.summary as string,
    category: row.category as string,
    tags: row.tags as string[],
    shareScope: row.share_scope as Article["shareScope"],
    popular: row.popular as boolean,
    useCase: row.use_case as string,
    steps: row.steps as string[],
    template: (row.template as string) ?? undefined,
    cautions: row.cautions as string[],
    relatedSlugs: row.related_slugs as string[],
    createdAt: row.created_at as string,
    updatedAt: row.updated_at as string,
  };
}

export async function getArticleBySlug(
  slug: string
): Promise<Article | undefined> {
  const { data, error } = await supabase
    .from("articles")
    .select("*")
    .eq("slug", slug)
    .single();
  if (error || !data) return undefined;
  return toArticle(data);
}

export async function getArticlesByCategory(
  categorySlug: string
): Promise<Article[]> {
  const { data, error } = await supabase
    .from("articles")
    .select("*")
    .eq("category", categorySlug)
    .order("updated_at", { ascending: false });
  if (error || !data) return [];
  return data.map(toArticle);
}

export async function getPopularArticles(): Promise<Article[]> {
  const { data, error } = await supabase
    .from("articles")
    .select("*")
    .eq("popular", true)
    .order("updated_at", { ascending: false });
  if (error || !data) return [];
  return data.map(toArticle);
}

export async function getExternalArticles(): Promise<Article[]> {
  const { data, error } = await supabase
    .from("articles")
    .select("*")
    .eq("share_scope", "external")
    .order("updated_at", { ascending: false });
  if (error || !data) return [];
  return data.map(toArticle);
}

export async function searchArticles(query: string): Promise<Article[]> {
  const q = `%${query}%`;
  const { data, error } = await supabase
    .from("articles")
    .select("*")
    .or(`title.ilike.${q},summary.ilike.${q}`)
    .order("updated_at", { ascending: false });
  if (error || !data) return [];
  // タグ検索はクライアント側でフィルタ（Supabaseの配列ilike非対応のため）
  const tagMatches = query.toLowerCase();
  const fromDb = data.map(toArticle);
  // DB検索で title/summary にマッチしなかったものでもタグでマッチするものを追加
  const { data: allData } = await supabase.from("articles").select("*");
  if (!allData) return fromDb;
  const allArticles = allData.map(toArticle);
  const dbSlugs = new Set(fromDb.map((a) => a.slug));
  const tagResults = allArticles.filter(
    (a) =>
      !dbSlugs.has(a.slug) &&
      a.tags.some((t) => t.toLowerCase().includes(tagMatches))
  );
  return [...fromDb, ...tagResults];
}

export async function getAllArticles(): Promise<Article[]> {
  const { data, error } = await supabase
    .from("articles")
    .select("*")
    .order("updated_at", { ascending: false });
  if (error || !data) return [];
  return data.map(toArticle);
}

// Article → Supabase row 変換（保存用）
export function toRow(article: Article): Record<string, unknown> {
  return {
    slug: article.slug,
    title: article.title,
    summary: article.summary,
    category: article.category,
    tags: article.tags,
    share_scope: article.shareScope,
    popular: article.popular ?? false,
    use_case: article.useCase,
    steps: article.steps,
    template: article.template ?? null,
    cautions: article.cautions,
    related_slugs: article.relatedSlugs,
    created_at: article.createdAt,
    updated_at: article.updatedAt,
  };
}
