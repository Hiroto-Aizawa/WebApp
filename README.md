# Web Application Development Environment

Django GraphQL + Vue 3 を使用した Web アプリケーション開発環境です。

## 技術スタック

### Backend

-   **Django 4.2** - Python Web フレームワーク
-   **Graphene-Django** - GraphQL API
-   **PostgreSQL** - データベース
-   **Redis** - キャッシュ・セッション管理
-   **JWT 認証** - ユーザー認証

### Frontend

-   **Vue 3** - JavaScript フレームワーク
-   **Apollo Client** - GraphQL クライアント
-   **Tailwind CSS** - CSS フレームワーク
-   **Vite** - ビルドツール
-   **Pinia** - 状態管理

## プロジェクト構成

```
project-root/
├── backend/              # Django GraphQL APIサーバー
│   ├── manage.py
│   ├── requirements.txt
│   ├── Dockerfile
│   ├── app/             # Django アプリケーション
│   ├── config/          # Django 設定
│   └── schema.py        # GraphQL スキーマ定義
├── app/                 # Vue3 フロントエンド
│   ├── package.json
│   ├── vite.config.js
│   ├── Dockerfile
│   ├── src/
│   ├── components/
│   └── graphql/         # GraphQL クエリ・ミューテーション
├── docker-compose.yml   # Docker 構成
├── .env.example         # 環境変数テンプレート
├── .gitignore
├── README.md
└── CLAUDE.md            # 開発指針
```

## 環境構築・起動手順

### 1. 前提条件

-   **Docker Desktop** がインストールされていること
-   **WSL2** が有効化されていること（Windows 環境の場合）
-   **Git** がインストールされていること

#### WSL2 + Docker Desktop の設定（Windows 環境）

1. **Docker Desktop を起動**
2. **Settings → Resources → WSL Integration**
3. **使用している WSL2 ディストリビューション**（Ubuntu など）**を有効化**
4. **Apply & Restart** をクリック

**WSL2 での Docker 接続確認:**

```bash
# Docker が利用可能か確認
docker --version
docker compose version  # 新しいコマンド形式
```

上記コマンド実行時に権限(permision)エラーが発生する場合は、  
[2. Docker デーモン接続権限エラー](#2-docker-デーモン接続権限エラー)  
を基にトラブルシューティングを行う

### 2. プロジェクトのクローン（またはダウンロード）

```bash
git clone <repository-url>
cd WebApp
```

### 3. 環境変数の設定

```bash
# 環境変数ファイルをコピー
cp .env.example .env

# 必要に応じて .env ファイルを編集
# 本番環境では SECRET_KEY と GRAPHQL_JWT_SECRET_KEY を変更してください
```

### 4. Docker 環境の起動

**方法 1: 新しい Docker Compose コマンド（推奨）**

```bash
# 全サービスをビルド・起動
docker compose up --build

# バックグラウンドで起動する場合
docker compose up --build -d
```

**方法 2: 従来の docker-compose コマンド**

```bash
# 全サービスをビルド・起動
docker-compose up --build

# バックグラウンドで起動する場合
docker-compose up --build -d
```

**⚠️ WSL2 でエラーが出る場合:**

-   Docker Desktop の WSL Integration が有効化されているか確認
-   Docker Desktop が起動しているか確認
-   WSL2 を再起動: `wsl --shutdown` → WSL2 再起動

### 5. データベースの初期化

**新しい Docker Compose コマンドの場合:**

```bash
# マイグレーション実行
docker compose exec backend python manage.py makemigrations
docker compose exec backend python manage.py migrate

# スーパーユーザー作成（管理画面用）
docker compose exec backend python manage.py createsuperuser
```

**従来の docker-compose コマンドの場合:**

```bash
# マイグレーション実行
docker-compose exec backend python manage.py makemigrations
docker-compose exec backend python manage.py migrate

# スーパーユーザー作成（管理画面用）
docker-compose exec backend python manage.py createsuperuser
```

### 6. アクセス確認

起動後、以下の URL にアクセスできます：

-   **フロントエンド**: http://localhost:3000
-   **GraphQL Playground**: http://localhost:8000/graphql/
-   **Django Admin**: http://localhost:8000/admin/
-   **PostgreSQL**: localhost:5432
-   **Redis**: localhost:6379

## 開発環境での作業

### バックエンド開発

**新しい Docker Compose コマンド:**

```bash
# Django シェル
docker compose exec backend python manage.py shell

# ログの確認
docker compose logs backend

# 新しいマイグレーション作成
docker compose exec backend python manage.py makemigrations

# マイグレーション実行
docker compose exec backend python manage.py migrate

# 静的ファイル収集
docker compose exec backend python manage.py collectstatic
```

### フロントエンド開発

**新しい Docker Compose コマンド:**

```bash
# npm コマンド実行
docker compose exec app npm install
docker compose exec app npm run lint

# ログの確認
docker compose logs app

# パッケージ追加
docker compose exec app npm install <package-name>
```

### データベース操作

**新しい Docker Compose コマンド:**

```bash
# PostgreSQL コンテナに接続
docker compose exec db psql -U postgres -d webapp_db

# データベースバックアップ
docker compose exec db pg_dump -U postgres webapp_db > backup.sql

# データベース復元
docker compose exec -T db psql -U postgres webapp_db < backup.sql
```

**従来のコマンドも利用可能:**
上記の `docker compose` を `docker-compose` に置き換えても同様に動作します。

## 環境停止・クリーンアップ

### 環境停止

**新しい Docker Compose コマンド:**

```bash
# サービス停止
docker compose down

# ボリュームも削除する場合
docker compose down -v
```

### 完全クリーンアップ

**新しい Docker Compose コマンド:**

```bash
# イメージ・ボリューム・ネットワーク全て削除
docker compose down -v --rmi all

# 未使用のDockerリソース削除
docker system prune -a
```

**従来のコマンド:**
`docker compose` を `docker-compose` に置き換えても同様に動作します。

## トラブルシューティング

### よくある問題と解決方法

#### 1. WSL2 で Docker コマンドが見つからない

**エラー:** `The command 'docker-compose' could not be found`

**解決方法:**

1. **Docker Desktop を起動**
2. **Settings → Resources → WSL Integration**
3. **使用中の WSL2 ディストリビューションを有効化**
4. **Apply & Restart**
5. **WSL2 を再起動:** `wsl --shutdown` → WSL2 再起動

#### 2. Docker デーモン接続権限エラー

**エラー:** `permission denied while trying to connect to the Docker daemon socket`

**解決方法:**

```bash
# 1. ユーザーをdockerグループに追加
sudo usermod -aG docker $USER

# 2. WSL2を完全に再起動
exit  # WSL2から抜ける
# Windowsコマンドプロンプトで: wsl --shutdown
# WSL2を再起動後、以下で確認
docker version

# 3. Docker Desktopが起動していることを確認
# タスクマネージャーで Docker Desktop プロセスを確認
```

#### 3. ポートが既に使用されている

```bash
# 使用中のポート確認
sudo lsof -i :3000  # フロントエンド
sudo lsof -i :8000  # バックエンド
sudo lsof -i :5432  # PostgreSQL

# プロセス終了
sudo kill -9 <PID>
```

#### 4. Docker コンテナが起動しない

```bash
# ログの詳細確認（新しいコマンド）
docker compose logs <service-name>

# コンテナの状態確認
docker compose ps

# 強制再ビルド
docker compose build --no-cache
```

#### 5. データベース接続エラー

```bash
# PostgreSQL コンテナの状態確認
docker-compose exec db pg_isready -U postgres

# データベース再起動
docker-compose restart db
```

#### 6. npm パッケージのインストールエラー

```bash
# node_modules をクリア
docker-compose exec app rm -rf node_modules package-lock.json
docker-compose exec app npm install
```

## 開発のコツ

### 1. ホットリロード

両環境ともホットリロードが有効になっているため、ファイルを編集すると自動的に反映されます。

### 2. GraphQL Playground の使用

http://localhost:8000/graphql/ で GraphQL クエリをテストできます。

### 3. ログの監視

```bash
# リアルタイムでログ確認
docker-compose logs -f backend
docker-compose logs -f app
```

### 4. パフォーマンス最適化

開発環境でのパフォーマンスが気になる場合：

```bash
# 不要なコンテナ停止
docker-compose stop redis  # Redis が不要な場合

# ログの制限
docker-compose logs --tail=50 backend
```

## 本番環境へのデプロイ

本番環境では以下の点を変更してください：

1. `.env` ファイルの設定

    - `DEBUG=False`
    - `SECRET_KEY` を安全な値に変更
    - `ALLOWED_HOSTS` を適切に設定

2. データベースとキャッシュの外部サービス使用を検討

3. 静的ファイルの配信に CDN を使用

4. HTTPS の有効化

## サポート・ドキュメント

-   [CLAUDE.md](./CLAUDE.md) - Claude Code 使用時の開発方針
-   [Django Documentation](https://docs.djangoproject.com/)
-   [Vue 3 Documentation](https://vuejs.org/)
-   [GraphQL Documentation](https://graphql.org/)

## ライセンス

このプロジェクトは MIT ライセンスの下で公開されています。
