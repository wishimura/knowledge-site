import type { Metadata } from "next";
import { Suspense } from "react";
import "./globals.css";
import Sidebar from "@/components/Sidebar";
import SearchBar from "@/components/SearchBar";
import MobileMenuButton from "@/components/MobileMenuButton";

export const metadata: Metadata = {
  title: {
    default: "社内ナレッジポータル",
    template: "%s | 社内ナレッジポータル",
  },
  description:
    "開発業務に必要なナレッジを整理し、すばやく情報を見つけるためのポータルサイトです。",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body>
        <div className="flex h-screen overflow-hidden">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:flex lg:w-60 lg:shrink-0 border-r border-gray-200 bg-white print:hidden">
            <Sidebar />
          </aside>

          <div className="flex-1 flex flex-col min-w-0">
            {/* Header */}
            <header className="shrink-0 flex items-center gap-3 px-4 py-3 bg-white border-b border-gray-200 print:hidden">
              <MobileMenuButton />
              <Suspense>
                <SearchBar className="flex-1 max-w-xl" />
              </Suspense>
            </header>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
              {children}
            </main>
          </div>
        </div>
      </body>
    </html>
  );
}
