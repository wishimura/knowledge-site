"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { categories } from "@/data/categories";

export default function Sidebar({ onClose }: { onClose?: () => void }) {
  const pathname = usePathname();

  return (
    <nav className="flex flex-col h-full">
      <Link
        href="/"
        className="block px-4 py-3 text-lg font-bold text-gray-800 border-b border-gray-200"
        onClick={onClose}
      >
        社内ナレッジ
      </Link>
      <div className="flex-1 overflow-y-auto py-2">
        <div className="px-4 py-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">
          カテゴリ
        </div>
        {categories.map((cat) => {
          const isActive = pathname === `/categories/${cat.slug}`;
          return (
            <Link
              key={cat.slug}
              href={`/categories/${cat.slug}`}
              className={`flex items-center gap-2 px-4 py-2 text-sm transition-colors ${
                isActive
                  ? "bg-blue-50 text-blue-700 font-medium"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              }`}
              onClick={onClose}
            >
              <span>{cat.icon}</span>
              <span>{cat.name}</span>
            </Link>
          );
        })}
        <div className="border-t border-gray-200 mt-3 pt-3">
          <Link
            href="/shared"
            className={`flex items-center gap-2 px-4 py-2 text-sm transition-colors ${
              pathname === "/shared"
                ? "bg-green-50 text-green-700 font-medium"
                : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
            }`}
            onClick={onClose}
          >
            <span>📤</span>
            <span>社外共有可の記事</span>
          </Link>
        </div>
      </div>
    </nav>
  );
}
