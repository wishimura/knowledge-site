import { NextRequest, NextResponse } from "next/server";
import { searchArticles } from "@/data/articles";

export async function GET(request: NextRequest) {
  const q = request.nextUrl.searchParams.get("q") ?? "";
  if (!q) {
    return NextResponse.json({ articles: [] });
  }
  const articles = await searchArticles(q);
  return NextResponse.json({ articles });
}
