import Link from "next/link";

export default function TagList({
  tags,
  linked = false,
}: {
  tags: string[];
  linked?: boolean;
}) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {tags.map((tag) =>
        linked ? (
          <Link
            key={tag}
            href={`/search?q=${encodeURIComponent(tag)}`}
            className="inline-block px-2 py-0.5 text-xs bg-blue-50 text-blue-600 rounded hover:bg-blue-100 transition-colors"
          >
            {tag}
          </Link>
        ) : (
          <span
            key={tag}
            className="inline-block px-2 py-0.5 text-xs bg-blue-50 text-blue-600 rounded"
          >
            {tag}
          </span>
        )
      )}
    </div>
  );
}
