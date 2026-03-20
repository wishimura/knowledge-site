-- Supabase SQL Editor で実行してください
-- テーブル作成
create table if not exists articles (
  slug text primary key,
  title text not null,
  summary text not null,
  category text not null,
  tags text[] not null default '{}',
  share_scope text not null default 'internal',
  popular boolean not null default false,
  use_case text not null,
  steps text[] not null default '{}',
  template text,
  cautions text[] not null default '{}',
  related_slugs text[] not null default '{}',
  created_at date not null default current_date,
  updated_at date not null default current_date
);

-- RLS（Row Level Security）を有効化し、全員に読み取りを許可
alter table articles enable row level security;

-- 読み取りポリシー（全員）
create policy "Anyone can read articles"
  on articles for select
  using (true);

-- 書き込みポリシー（anon キーでも更新可能にする ※ 本番運用時は認証を追加推奨）
create policy "Anyone can insert articles"
  on articles for insert
  with check (true);

create policy "Anyone can update articles"
  on articles for update
  using (true);
