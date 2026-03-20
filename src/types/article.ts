export type ShareScope = "internal" | "external";

export interface Article {
  slug: string;
  title: string;
  summary: string;
  category: string;
  tags: string[];
  shareScope: ShareScope;
  popular?: boolean;
  useCase: string;
  steps: string[];
  template?: string;
  cautions: string[];
  relatedSlugs: string[];
  createdAt: string;
  updatedAt: string;
}

export interface Category {
  slug: string;
  name: string;
  description: string;
  icon: string;
}
