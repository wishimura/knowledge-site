import { Article } from "@/types/article";

export const articles: Article[] = [
  {
    slug: "sendgrid-account-request",
    title: "SendGridアカウント作成依頼",
    summary:
      "クライアントにSendGridアカウントの作成・招待を依頼する際のテンプレートと手順です。",
    category: "client-request-templates",
    tags: ["SendGrid", "クライアント向け", "社内向け"],
    shareScope: "external",
    popular: true,
    useCase:
      "新規プロジェクトでメール送信機能が必要になった場合、クライアントにSendGridアカウントの作成を依頼する際に使用します。",
    steps: [
      "クライアントにSendGridアカウントの作成を依頼する",
      "アカウント作成後、開発チームのメールアドレスをチームメイトとして招待してもらう",
      "招待メールからアカウントにアクセスし、APIキーを発行する",
      "APIキーをプロジェクトの環境変数に設定する",
      "テストメールを送信して動作確認を行う",
    ],
    template: `件名: 【お願い】SendGridアカウントの作成について

○○様

お世話になっております。△△です。

現在開発中の□□機能にて、メール送信機能の実装が必要となりました。
メール送信サービスとしてSendGridを利用したく、以下のお手続きをお願いできますでしょうか。

【お願い事項】
1. SendGrid（https://sendgrid.com/）にてアカウントを作成してください
2. アカウント作成後、以下のメールアドレスをチームメイトとして招待してください
   - dev-team@example.com

【備考】
- 無料プランでも月12,000通まで送信可能です
- クレジットカードの登録は不要です（無料プランの場合）
- ご不明点がございましたらお気軽にご連絡ください

お手数をおかけいたしますが、よろしくお願いいたします。`,
    cautions: [
      "APIキーは絶対にGitリポジトリにコミットしないこと",
      "本番用とテスト用でAPIキーを分けること",
      "SendGridの無料プランには送信数制限がある（月12,000通）",
      "送信元ドメインの認証（Domain Authentication）を本番前に必ず行うこと",
    ],
    relatedSlugs: ["stripe-invite-request", "google-maps-api-request"],
    createdAt: "2025-01-15",
    updatedAt: "2025-03-01",
  },
  {
    slug: "stripe-invite-request",
    title: "Stripe招待依頼",
    summary:
      "クライアントにStripeアカウントへの招待を依頼する際のテンプレートと手順です。",
    category: "client-request-templates",
    tags: ["Stripe", "クライアント向け", "社内向け"],
    shareScope: "external",
    popular: true,
    useCase:
      "決済機能の実装が必要なプロジェクトで、クライアントのStripeアカウントに開発チームを招待してもらう際に使用します。",
    steps: [
      "クライアントにStripeアカウントの有無を確認する",
      "アカウントがない場合は作成を依頼する",
      "開発チームのメールアドレスを伝え、チームメンバーとして招待を依頼する",
      "招待を受諾し、テスト環境のAPIキーを取得する",
      "テスト環境で決済フローの動作確認を行う",
    ],
    template: `件名: 【お願い】Stripeアカウントへの招待について

○○様

お世話になっております。△△です。

□□の決済機能開発にあたり、Stripeアカウントへのアクセスが必要となります。
以下のお手続きをお願いできますでしょうか。

【お願い事項】
1. Stripeダッシュボード（https://dashboard.stripe.com/）にログインしてください
2. 「設定」→「チーム」から以下のメールアドレスを「開発者」権限で招待してください
   - dev-team@example.com

【備考】
- まずはテストモードでの開発を行います
- 本番の決済は、機能の動作確認完了後に切り替えます
- Stripeアカウントをまだお持ちでない場合は、別途作成手順をご案内いたします

お手数をおかけいたしますが、よろしくお願いいたします。`,
    cautions: [
      "本番のシークレットキーは厳重に管理すること",
      "テストモードと本番モードのキーを混同しないこと",
      "Webhook署名の検証を必ず実装すること",
      "PCI DSS準拠のため、カード情報はStripe Elements/Checkoutで処理すること",
    ],
    relatedSlugs: ["sendgrid-account-request", "google-maps-api-request"],
    createdAt: "2025-01-20",
    updatedAt: "2025-03-01",
  },
  {
    slug: "google-maps-api-request",
    title: "Google Maps APIキー取得依頼",
    summary:
      "クライアントにGoogle Maps APIキーの取得を依頼する際のテンプレートと手順です。",
    category: "client-request-templates",
    tags: ["Google Maps", "クライアント向け", "社内向け"],
    shareScope: "external",
    popular: true,
    useCase:
      "地図表示や住所検索機能が必要なプロジェクトで、クライアントにGoogle Maps APIキーの取得を依頼する際に使用します。",
    steps: [
      "クライアントにGoogle Cloud Consoleへのアクセスを確認する",
      "プロジェクト作成とMaps API有効化の手順を案内する",
      "APIキーの発行を依頼する",
      "発行されたAPIキーにリファラ制限を設定してもらう",
      "APIキーをプロジェクトに設定し動作確認を行う",
    ],
    template: `件名: 【お願い】Google Maps APIキーの取得について

○○様

お世話になっております。△△です。

□□の地図機能開発にあたり、Google Maps APIキーが必要となります。
以下のお手続きをお願いできますでしょうか。

【お願い事項】
1. Google Cloud Console（https://console.cloud.google.com/）にアクセスしてください
2. 新しいプロジェクトを作成するか、既存プロジェクトを選択してください
3. 「APIとサービス」→「ライブラリ」から以下のAPIを有効化してください
   - Maps JavaScript API
   - Geocoding API（住所検索が必要な場合）
   - Places API（スポット検索が必要な場合）
4. 「APIとサービス」→「認証情報」からAPIキーを発行してください
5. 発行されたAPIキーを共有してください

【備考】
- Google Cloud Platformには無料枠があります（月$200相当）
- 請求先アカウントの設定が必要です
- APIキーにはリファラ制限をかけることを推奨します（設定方法は別途ご案内可能です）

お手数をおかけいたしますが、よろしくお願いいたします。`,
    cautions: [
      "APIキーには必ずリファラ制限を設定すること",
      "利用量の上限アラートを設定しておくこと",
      "APIキーをフロントエンドのコードに直接埋め込む場合はリファラ制限が必須",
      "無料枠を超えると課金が発生するため、クライアントに事前に説明すること",
    ],
    relatedSlugs: ["sendgrid-account-request", "stripe-invite-request"],
    createdAt: "2025-02-01",
    updatedAt: "2025-03-05",
  },
  {
    slug: "bubble-release-checklist",
    title: "Bubble本番リリースチェックリスト",
    summary:
      "Bubbleアプリを本番環境にデプロイする際に確認すべき項目のチェックリストです。",
    category: "dev-checklists",
    tags: ["Bubble", "本番リリース", "テスト", "チェックリスト"],
    shareScope: "internal",
    popular: true,
    useCase:
      "Bubbleで開発したアプリケーションを本番環境にデプロイする前に、漏れなく確認を行うために使用します。",
    steps: [
      "開発環境での全機能テストを完了する",
      "以下のチェックリストを確認する",
      "クライアントに最終確認を依頼する",
      "本番デプロイの日程をクライアントと調整する",
      "デプロイ実行後、本番環境で動作確認を行う",
    ],
    template: `## Bubble本番リリースチェックリスト

### 基本設定
- [ ] アプリ名が正しいか
- [ ] ファビコンが設定されているか
- [ ] OGP画像が設定されているか
- [ ] SEO設定（title, description）が正しいか

### データベース
- [ ] 本番用のデータが正しく投入されているか
- [ ] テストデータが残っていないか
- [ ] Privacy Rulesが適切に設定されているか
- [ ] データ型のフィールド設定が正しいか

### 認証・セキュリティ
- [ ] ログイン/ログアウトが正常に動作するか
- [ ] パスワードリセットが動作するか
- [ ] ページアクセス権限が正しく設定されているか
- [ ] APIキーが本番用に設定されているか

### 外部連携
- [ ] 決済（Stripe等）が本番モードになっているか
- [ ] メール送信（SendGrid等）の設定が正しいか
- [ ] 外部APIのエンドポイントが本番用か
- [ ] Webhookの設定が正しいか

### UI/UX
- [ ] レスポンシブ対応が問題ないか
- [ ] 全ページの表示を確認したか
- [ ] エラーメッセージが適切か
- [ ] ローディング表示があるか

### パフォーマンス
- [ ] ページの読み込み速度に問題がないか
- [ ] 画像が最適化されているか
- [ ] 不要なワークフローが無効化されているか

### ドメイン・SSL
- [ ] カスタムドメインが設定されているか
- [ ] SSL証明書が有効か
- [ ] リダイレクト設定が正しいか`,
    cautions: [
      "デプロイ前に必ずDevelopment版のバックアップを取ること",
      "デプロイは営業時間外に行うことを推奨",
      "本番デプロイ後はすぐにロールバックできるよう準備しておくこと",
      "Stripeなどの決済系は特に慎重にテストモード→本番モードの切り替えを確認すること",
    ],
    relatedSlugs: ["ai-code-review", "project-kickoff-agreement"],
    createdAt: "2025-01-10",
    updatedAt: "2025-03-10",
  },
  {
    slug: "ai-code-review",
    title: "AIコードレビュー観点",
    summary:
      "AIを活用したコードレビューの観点・プロンプト集です。レビュー効率化に活用してください。",
    category: "ai-review",
    tags: ["AIレビュー", "社内向け", "セキュリティ"],
    shareScope: "internal",
    popular: true,
    useCase:
      "AIツール（Claude、ChatGPT等）を使ってコードレビューを行う際のレビュー観点とプロンプトテンプレートです。",
    steps: [
      "レビュー対象のコードを準備する",
      "以下の観点に沿ったプロンプトを使用する",
      "AIの指摘事項を確認し、妥当性を人間が判断する",
      "必要な修正を行い、再度レビューを実行する",
    ],
    template: `## AIコードレビュー用プロンプト

### セキュリティ観点
以下のコードにセキュリティ上の問題がないかレビューしてください。
特に以下の観点で確認してください：
- SQLインジェクション
- XSS（クロスサイトスクリプティング）
- CSRF対策
- 認証・認可の不備
- 機密情報のハードコーディング
- 入力値のバリデーション不足

### パフォーマンス観点
以下のコードのパフォーマンス上の問題を指摘してください：
- N+1クエリ
- 不要な再レンダリング
- メモリリーク
- 非効率なアルゴリズム
- キャッシュの活用不足

### 可読性・保守性観点
以下のコードの可読性と保守性を改善するための提案をしてください：
- 命名規則の一貫性
- 関数の分割
- コメントの適切性
- エラーハンドリング
- テスタビリティ

### Bubble固有観点
以下のBubbleワークフローに問題がないかレビューしてください：
- Privacy Rulesの設定漏れ
- ワークフローの実行順序
- 条件分岐の網羅性
- API Connectorの設定
- レスポンシブの崩れ`,
    cautions: [
      "AIの指摘を鵜呑みにせず、必ず人間がレビューすること",
      "機密性の高いコードを外部AIサービスに送信する際は注意すること",
      "AIのレビュー結果は参考情報であり、最終判断は開発者が行うこと",
      "セキュリティ関連の指摘は特に慎重に対応すること",
    ],
    relatedSlugs: ["bubble-release-checklist", "project-kickoff-agreement"],
    createdAt: "2025-02-15",
    updatedAt: "2025-03-15",
  },
  {
    slug: "project-kickoff-agreement",
    title: "プロジェクト開始時の合意事項",
    summary:
      "プロジェクト開始時にクライアントと合意すべき事項のテンプレートです。",
    category: "project-operations",
    tags: ["クライアント向け", "社内向け", "テンプレート"],
    shareScope: "external",
    popular: true,
    useCase:
      "新規プロジェクト開始時に、クライアントとの認識齟齬を防ぐために合意事項を整理する際に使用します。",
    steps: [
      "テンプレートをベースにプロジェクト固有の内容を記入する",
      "社内でレビューを行う",
      "クライアントに共有し、内容を確認してもらう",
      "双方合意の上、プロジェクトを開始する",
    ],
    template: `## プロジェクト開始時の合意事項

### 1. プロジェクト概要
- プロジェクト名:
- 開始日:
- 目標完了日:
- プロジェクトの目的:

### 2. スコープ
- 開発対象の機能一覧:
  - [ ] 機能A
  - [ ] 機能B
  - [ ] 機能C
- スコープ外の事項:
  -

### 3. 体制・連絡方法
- 連絡手段: Slack / メール / その他
- 定例ミーティング: 週1回 / 隔週 / なし
- 緊急連絡先:
  - 開発側:
  - クライアント側:

### 4. 開発環境・ツール
- 開発プラットフォーム: Bubble / Next.js / その他
- デザインツール: Figma / その他
- コミュニケーション: Slack / Teams / その他
- タスク管理: Notion / Jira / その他

### 5. アカウント・権限
- 必要な外部サービスアカウント:
  - [ ] Stripe
  - [ ] SendGrid
  - [ ] Google Cloud Platform
  - [ ] その他
- 各アカウントの契約・費用負担: クライアント側

### 6. 納品・検収
- 検収期間: ○営業日
- バグ修正対応期間: 検収完了後○ヶ月
- 納品物:
  - [ ] アプリケーション
  - [ ] 操作マニュアル
  - [ ] ソースコード

### 7. 費用・支払い
- 見積金額:
- 支払いスケジュール:
- 追加開発の単価:

### 8. その他
- NDA: 締結済 / 未締結
- 知的財産権:
- 秘密保持: `,
    cautions: [
      "スコープは具体的に記載し、曖昧な表現を避けること",
      "スコープ外の事項も明確にしておくこと",
      "口頭での合意ではなく、必ず書面（テキスト）で残すこと",
      "変更が発生した場合は、都度合意事項を更新すること",
    ],
    relatedSlugs: ["bubble-release-checklist", "ai-code-review"],
    createdAt: "2025-01-05",
    updatedAt: "2025-03-01",
  },
  {
    slug: "security-checklist",
    title: "セキュリティ確認チェックリスト",
    summary:
      "Webアプリケーション開発時に確認すべきセキュリティ項目のチェックリストです。",
    category: "security",
    tags: ["セキュリティ", "チェックリスト", "社内向け"],
    shareScope: "internal",
    popular: false,
    useCase:
      "Webアプリケーションの開発・リリース前に、セキュリティ上の問題がないか確認する際に使用します。",
    steps: [
      "チェックリストの各項目を確認する",
      "問題がある項目は修正する",
      "全項目クリア後、セキュリティレビュー担当者に確認を依頼する",
    ],
    template: `## セキュリティ確認チェックリスト

### 認証・認可
- [ ] パスワードは適切にハッシュ化されているか
- [ ] セッション管理が適切か
- [ ] 認可チェックが全APIエンドポイントで行われているか
- [ ] パスワードリセット機能のセキュリティは十分か

### データ保護
- [ ] 機密情報がログに出力されていないか
- [ ] APIキー・シークレットが環境変数で管理されているか
- [ ] データベースのバックアップが設定されているか
- [ ] 通信がHTTPSで暗号化されているか

### 入力検証
- [ ] ユーザー入力のバリデーションが実装されているか
- [ ] SQLインジェクション対策が施されているか
- [ ] XSS対策が施されているか
- [ ] ファイルアップロードの検証が実装されているか

### インフラ
- [ ] サーバーのOS・ミドルウェアが最新か
- [ ] 不要なポートが閉じられているか
- [ ] エラーメッセージに内部情報が含まれていないか`,
    cautions: [
      "チェックリストは最低限の項目であり、プロジェクトに応じて追加すること",
      "セキュリティは継続的に確認が必要（リリース時だけではない）",
      "不明な点はセキュリティに詳しいメンバーに相談すること",
    ],
    relatedSlugs: ["bubble-release-checklist", "ai-code-review"],
    createdAt: "2025-02-10",
    updatedAt: "2025-03-10",
  },
  {
    slug: "client-progress-report-template",
    title: "クライアント向け進捗報告テンプレート",
    summary:
      "クライアントへの定期進捗報告に使用するテンプレートです。",
    category: "client-shared-materials",
    tags: ["クライアント向け", "テンプレート"],
    shareScope: "external",
    popular: false,
    useCase:
      "クライアントへの週次・隔週の進捗報告時に、報告内容を整理するために使用します。",
    steps: [
      "テンプレートに今週の進捗を記入する",
      "来週の予定を記入する",
      "課題・相談事項があれば記載する",
      "クライアントに共有する",
    ],
    template: `## 進捗報告（○月○日〜○月○日）

### 今週の実績
| 項目 | ステータス | 備考 |
|------|-----------|------|
| 機能A | 完了 | テスト済み |
| 機能B | 進行中（80%） | ○日完了予定 |
| 機能C | 未着手 | 来週開始予定 |

### 来週の予定
- 機能Bの完了
- 機能Cの開発開始
- 結合テストの実施

### 課題・相談事項
- （あれば記載）

### 全体進捗
- 全体進捗率: ○%
- スケジュール: 予定通り / ○日遅延`,
    cautions: [
      "社内の技術的な課題はクライアント向けに言い換えること",
      "遅延が発生している場合は早めに報告すること",
      "数字（進捗率）は根拠を持って報告すること",
    ],
    relatedSlugs: ["project-kickoff-agreement"],
    createdAt: "2025-02-20",
    updatedAt: "2025-03-15",
  },
];

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}

export function getArticlesByCategory(categorySlug: string): Article[] {
  return articles.filter((a) => a.category === categorySlug);
}

export function getPopularArticles(): Article[] {
  return articles.filter((a) => a.popular);
}

export function getExternalArticles(): Article[] {
  return articles.filter((a) => a.shareScope === "external");
}

export function searchArticles(query: string): Article[] {
  const q = query.toLowerCase();
  return articles.filter(
    (a) =>
      a.title.toLowerCase().includes(q) ||
      a.summary.toLowerCase().includes(q) ||
      a.tags.some((t) => t.toLowerCase().includes(q))
  );
}
