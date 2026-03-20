import { ShareScope } from "@/types/article";

const config: Record<ShareScope, { label: string; className: string }> = {
  internal: {
    label: "社内用",
    className: "bg-gray-100 text-gray-600",
  },
  external: {
    label: "社外共有可",
    className: "bg-green-100 text-green-700",
  },
};

export default function ShareScopeLabel({ scope }: { scope: ShareScope }) {
  const { label, className } = config[scope];
  return (
    <span
      className={`inline-block shrink-0 px-2 py-0.5 text-xs font-medium rounded ${className}`}
    >
      {label}
    </span>
  );
}
