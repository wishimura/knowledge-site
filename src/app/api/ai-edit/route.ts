import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { supabase } from "@/lib/supabase";
import { Article } from "@/types/article";
import { toRow } from "@/data/articles";

const anthropic = new Anthropic();

const SYSTEM_PROMPT = `あなたは社内ナレッジ記事の編集アシスタントです。
ユーザーから現在の記事データ（JSON）と編集指示が渡されます。
指示に従って記事を編集し、編集後の記事を **JSONのみ** で返してください。

ルール:
- 返却するJSONはArticle型の構造を維持すること
- フィールド名はキャメルケース（slug, title, summary, category, tags, shareScope, popular, useCase, steps, template, cautions, relatedSlugs, createdAt, updatedAt）
- updatedAtは今日の日付（YYYY-MM-DD）に更新すること
- slug, createdAtは変更しないこと
- 指示されていないフィールドはそのまま維持すること
- JSON以外のテキスト（説明文など）は一切含めないこと
- 日本語で記述すること`;

export async function POST(request: NextRequest) {
  try {
    const { slug, prompt } = await request.json();

    if (!slug || !prompt) {
      return NextResponse.json(
        { error: "slug と prompt は必須です" },
        { status: 400 }
      );
    }

    // 現在の記事をSupabaseから取得
    const { data: row, error: fetchError } = await supabase
      .from("articles")
      .select("*")
      .eq("slug", slug)
      .single();

    if (fetchError || !row) {
      return NextResponse.json(
        { error: "記事が見つかりません" },
        { status: 404 }
      );
    }

    // キャメルケースに変換した記事
    const currentArticle: Article = {
      slug: row.slug,
      title: row.title,
      summary: row.summary,
      category: row.category,
      tags: row.tags,
      shareScope: row.share_scope,
      popular: row.popular,
      useCase: row.use_case,
      steps: row.steps,
      template: row.template,
      cautions: row.cautions,
      relatedSlugs: row.related_slugs,
      createdAt: row.created_at,
      updatedAt: row.updated_at,
    };

    // Claude APIで編集
    const message = await anthropic.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 8192,
      system: SYSTEM_PROMPT,
      messages: [
        {
          role: "user",
          content: `## 現在の記事データ\n\`\`\`json\n${JSON.stringify(currentArticle, null, 2)}\n\`\`\`\n\n## 編集指示\n${prompt}`,
        },
      ],
    });

    // レスポンスからJSONを抽出
    const responseText =
      message.content[0].type === "text" ? message.content[0].text : "";

    let editedArticle: Article;
    try {
      // ```json ... ``` で囲まれている場合に対応
      const jsonMatch = responseText.match(/```json?\s*([\s\S]*?)```/);
      const jsonStr = jsonMatch ? jsonMatch[1].trim() : responseText.trim();
      editedArticle = JSON.parse(jsonStr);
    } catch {
      return NextResponse.json(
        { error: "AIの応答をパースできませんでした", raw: responseText },
        { status: 500 }
      );
    }

    // Supabaseに保存
    const rowData = toRow(editedArticle);
    const { error: updateError } = await supabase
      .from("articles")
      .update(rowData)
      .eq("slug", slug);

    if (updateError) {
      return NextResponse.json(
        { error: "記事の保存に失敗しました", detail: updateError.message },
        { status: 500 }
      );
    }

    return NextResponse.json({ article: editedArticle });
  } catch (err) {
    const errorMessage =
      err instanceof Error ? err.message : "不明なエラーが発生しました";
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
