# WebApp

構築された環境:

1. プロジェクト構造 - Django GraphQL バックエンドと Vue3 フロントエンドの分離構成
2. Docker 環境 - PostgreSQL、Redis、Django、Vue3 の統合開発環境
3. バックエンド - Django 4.2 + Graphene-Django + JWT 認証の基本 GraphQL API
4. フロントエンド - Vue 3 + Apollo Client + Tailwind CSS の基本 UI
5. 環境設定 - 開発・本番用の環境変数設定と Git 設定

## 開発開始手順:

### 環境変数設定

`cp .env.example .env`

### Docker 環境起動

`$ docker-compose up --build`

## アクセス URL

### フロントエンド:

http://localhost:3000

### Django GraphQL:

http://localhost:8000/graphql/

### Django Admin:

http://localhost:8000/admin/

### test

基本的なユーザー認証機能（登録・ログイン）と GraphQL 接続テスト機能が実装されており、CLA
UDE.md に記載された開発方針に沿って段階的に機能拡張が可能です。
