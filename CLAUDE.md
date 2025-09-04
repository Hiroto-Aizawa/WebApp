# CLAUDE.md - Web アプリケーション開発指針

このドキュメントは、Claude Code を使用した Web アプリケーション開発のための指針書です。

## プロジェクト構成

```
project-root/
├── backend/          # Django GraphQL APIサーバー
│   ├── manage.py
│   ├── requirements.txt
│   ├── Dockerfile
│   ├── app/
│   ├── config/
│   ├── schema.py     # GraphQLスキーマ定義
│   └── ...
├── app/              # Vue3フロントエンド
│   ├── package.json
│   ├── vite.config.js
│   ├── nuxt.config.ts  # Nuxt3使用時
│   ├── Dockerfile
│   ├── src/
│   ├── components/
│   ├── graphql/      # GraphQLクエリ・ミューテーション
│   └── ...
├── docker-compose.yml
├── .env.example
├── .gitignore
└── Claude.md         # このファイル
```

## 技術スタック

### Backend (Django + Python + GraphQL)

-   **フレームワーク**: Django 4.x + Graphene-Django (GraphQL)
-   **データベース**: PostgreSQL (開発時は SQLite 可)
-   **認証**: Django 標準認証 + JWT (django-graphql-jwt)
-   **その他**: Celery (非同期処理), Redis (キャッシュ)

### Frontend (Vue3 + JavaScript)

-   **フレームワーク**: Vue 3 (Composition API 推奨)
-   **メタフレームワーク**: Nuxt 3 (必要に応じて)
-   **ビルドツール**: Vite
-   **状態管理**: Pinia
-   **UI**: Tailwind CSS / Vuetify
-   **GraphQL クライアント**: Apollo Client / GraphQL Request

## Claude Code 開発方針

### 1. 開発フロー

1. **要件定義**: 機能要件を明確に定義
2. **設計**: GraphQL スキーマ設計とデータモデル設計
3. **Backend 開発**: GraphQL API 実装とテスト
4. **Frontend 開発**: UI/UX 実装と GraphQL クエリ統合
5. **統合テスト**: E2E テストと GraphQL API テストの実行

### 2. Claude Code への指示方針

#### 効果的な指示の書き方

-   **具体的で明確な指示**: 「ユーザー認証機能を実装してください」ではなく「Graphene-Django で JWT 認証を使用したユーザー登録・ログイン・ログアウトの GraphQL Mutation を実装してください」
-   **技術スタック明示**: 使用する技術とバージョンを明記
-   **スキーマ設計の指定**: GraphQL スキーマの構造を明確に指定
-   **制約条件の明記**: セキュリティ要件、パフォーマンス要件など

#### Backend 開発での指示例

```
Graphene-Djangoを使用して、以下のGraphQL APIを実装してください：

1. Userモデルの拡張（プロフィール画像、自己紹介フィールド追加）
2. ユーザー登録Mutation（バリデーション付き）
3. JWT認証機能（django-graphql-jwt使用）
4. ユーザープロフィール取得Query
5. プロフィール更新Mutation

ディレクトリ: backend/
使用技術: Django 4.2, Graphene-Django, django-graphql-jwt
セキュリティ: パスワードハッシュ化、入力値検証、認証必須のフィールド設定
スキーマ: 型安全性を重視した設計
```

#### Frontend 開発での指示例

```
Vue 3 Composition APIとApollo Clientを使用して、以下のコンポーネントを作成してください：

1. ログインフォームコンポーネント（GraphQL Mutation使用）
2. ユーザープロフィール表示コンポーネント（GraphQL Query使用）
3. 認証状態管理（Pinia store + Apollo Client）
4. GraphQLクエリ・ミューテーションの定義
5. エラーハンドリング（GraphQLエラー対応）

ディレクトリ: app/src/
UI: Tailwind CSSを使用
GraphQL: Apollo Client でbackend GraphQL APIと連携
状態管理: Pinia + Apollo Client Cache
```

### 3. コーディング規約

#### Backend (Django + GraphQL)

-   **命名規則**: スネークケース（snake_case）
-   **コメント**: 日本語可、複雑なロジックには必須
-   **ファイル分割**: models, schema, mutations, queries, types を適切に分離
-   **エラーハンドリング**: GraphQL エラー形式に準拠、適切なエラーメッセージ
-   **スキーマ設計**: 型安全性を重視、適切なリレーション定義

#### Frontend (Vue3 + GraphQL)

-   **命名規則**:
    -   コンポーネント: パスカルケース（PascalCase）
    -   変数・関数: キャメルケース（camelCase）
-   **コンポーネント設計**: 単一責任の原則、再利用可能な設計
-   **状態管理**: Pinia でグローバル状態を管理、Apollo Client でキャッシュ管理、コンポーネント固有の状態は ref/reactive を使用
-   **GraphQL**: クエリ・ミューテーションの適切な分離、フラグメント活用による再利用性向上

### 4. 開発環境設定

#### Docker 開発環境

-   **backend**: Python 3.11 + Django + Graphene-Django
-   **app**: Node.js 18 + Vue3 + Apollo Client
-   **database**: PostgreSQL 15
-   **cache**: Redis 7

#### 環境変数管理

```
# .env.example
DATABASE_URL=postgresql://user:password@db:5432/dbname
REDIS_URL=redis://redis:6379/0
SECRET_KEY=your-secret-key
DEBUG=True
ALLOWED_HOSTS=localhost,127.0.0.1
CORS_ALLOWED_ORIGINS=http://localhost:3000
GRAPHQL_JWT_SECRET_KEY=your-graphql-jwt-secret
GRAPHQL_JWT_ALGORITHM=HS256
```

### 5. GraphQL API 設計方針

#### GraphQL スキーマ設計

-   **エンドポイント**: `/graphql/` 単一エンドポイント
-   **認証**: JWT（JSON Web Token）を Header で送信
-   **スキーマ構造**: Query, Mutation, Subscription を適切に分離
-   **型設計**: 強い型付けを活用、Nullable/NonNull を明確に定義
-   **ペジネーション**: Relay 形式の Connection/Edge パターン使用

#### パフォーマンス最適化

-   **N+1 問題対策**: DataLoader パターンの実装
-   **クエリ複雑度制限**: クエリの深度・複雑度制限
-   **キャッシュ戦略**: Apollo Client Cache + Redis 活用
-   **バッチング**: 複数リクエストのバッチ処理

#### GraphQL セキュリティ・認可

-   **認証**: JWT（JSON Web Token）を Header で送信
-   **認可**: GraphQL フィールドレベルでの権限制御
-   **CORS**: フロントエンドからのリクエストを許可
-   **セキュリティ**: HTTPS 必須（本番環境）、クエリ複雑度制限、適切なバリデーション

### 6. テスト方針

#### Backend テスト

-   **単体テスト**: Django 標準の TestCase を使用
-   **GraphQL テスト**: graphene-django-testing を使用したスキーマテスト
-   **Mutation/Query テスト**: 認証・認可を含む統合テスト
-   **カバレッジ**: 80%以上を目標

#### Frontend テスト

-   **単体テスト**: Vitest + Vue Test Utils
-   **GraphQL テスト**: Apollo Client MockedProvider でのモックテスト
-   **E2E テスト**: Playwright（必要に応じて）

### 7. デプロイ方針

#### 開発環境

-   **コンテナ**: Docker Compose 使用
-   **ホットリロード**: 両環境で開発時は自動リロード有効
-   **GraphQL Playground**: 開発時は GraphQL Playground を有効化

#### 本番環境

-   **Backend**: Gunicorn + Nginx
-   **Frontend**: Static files + CDN
-   **データベース**: PostgreSQL
-   **監視**: ログ収集とパフォーマンス監視
-   **GraphQL**: 本番環境では Playground を無効化

## Claude Code 使用時のベストプラクティス

### 1. 段階的開発

大きな機能を一度に実装せず、小さな単位に分けて段階的に開発する

### 2. GraphQL 特化の指示

-   スキーマ設計から始める
-   Query/Mutation を明確に分離
-   型安全性を重視した実装

### 3. コードレビューの観点

-   GraphQL スキーマの整合性チェック
-   セキュリティチェック（認証・認可）
-   パフォーマンス確認（N+1 問題等）
-   コーディング規約準拠

### 4. エラーハンドリング

-   GraphQL エラー形式の統一
-   ユーザーフレンドリーなエラーメッセージ
-   ログ出力の実装

## 参考リンク

-   [Graphene-Django Documentation](https://docs.graphene-python.org/projects/django/en/latest/)
-   [Django GraphQL JWT](https://django-graphql-jwt.domake.io/)
-   [Vue 3 Documentation](https://vuejs.org/)
-   [Apollo Client Documentation](https://www.apollographql.com/docs/react/)
-   [Nuxt 3 Documentation](https://nuxt.com/)
-   [Pinia Documentation](https://pinia.vuejs.org/)
-   [Claude Code Documentation](https://docs.anthropic.com/en/docs/claude-code)
