# Inertia Rails + FSD アーキテクチャ サンプル

Rails + Inertia.js + React を使用し、FSD（Feature-Sliced Design）アーキテクチャでサブドメイン分離を実現するサンプルプロジェクト。

## 技術スタック

- Ruby 3.4.4
- Rails 8.0.4
- React 18
- TypeScript
- Vite (vite_rails)
- Inertia.js (inertia_rails)
- Tailwind CSS
- Sass/SCSS (CSS Modules 対応)
- clsx (className 結合)

## セットアップ

```bash
bundle install
npm install
bin/dev
```

## アクセス URL

| サブドメイン | URL | 用途 |
|-------------|-----|------|
| www | http://www.localhost:3100 | 公開サイト |
| admin | http://admin.localhost:3100 | 管理画面 |

## ディレクトリ構成

### フロントエンド（FSD アーキテクチャ）

```
app/frontend/
├── entrypoints/              # エントリーポイント
│   ├── www.tsx              # www 用
│   └── admin.tsx            # admin 用
│
├── www/                      # www サブドメイン
│   ├── pages/               # ページコンポーネント（直接 .tsx）
│   │   └── home.tsx
│   ├── widgets/             # 複合 UI ブロック（※将来追加）
│   ├── features/            # ユーザーアクション（※将来追加）
│   ├── entities/            # www 固有エンティティ（※将来追加）
│   └── shared/              # www 固有の共有物
│       ├── layouts/
│       │   └── www_layout.tsx
│       └── styles/
│           ├── tailwind.css # Tailwind CSS
│           └── global.scss  # テーマ・カスタムスタイル（SCSS）
│
├── admin/                    # admin サブドメイン
│   ├── pages/
│   │   └── dashboard.tsx
│   └── shared/
│       ├── layouts/
│       │   └── admin_layout.tsx
│       └── styles/
│           ├── tailwind.css
│           └── global.scss
│
├── common/                   # 全サブドメイン共通
│   ├── shared/              # 共通基盤
│   │   ├── ui/              # UI コンポーネント
│   │   │   ├── button/
│   │   │   │   ├── button.tsx
│   │   │   │   ├── button.module.scss
│   │   │   │   └── index.ts
│   │   │   └── card/
│   │   │       ├── card.tsx
│   │   │       ├── card.module.scss
│   │   │       └── index.ts
│   │   └── lib/             # ユーティリティ関数
│   └── entities/            # 共通エンティティ
│       └── item/            # Item エンティティ
│           ├── ui/
│           │   └── item_card.tsx
│           └── model/
│               └── types.ts
│
├── ssr/                      # SSR エントリーポイント
│   ├── www.tsx
│   └── admin.tsx
│
└── types/                    # 型定義
    ├── index.ts
    └── scss.d.ts             # SCSS モジュール用型定義
```

### バックエンド

```
app/
├── controllers/
│   ├── www/                  # www サブドメイン用
│   │   ├── base_controller.rb
│   │   └── home_controller.rb
│   └── admin/                # admin サブドメイン用
│       ├── base_controller.rb
│       └── dashboard_controller.rb
│
└── views/layouts/
    ├── www.html.erb          # www 用レイアウト
    └── admin.html.erb        # admin 用レイアウト
```

## FSD アーキテクチャ

### レイヤー構造

```
pages → widgets → features → entities → shared
  ↓        ↓         ↓          ↓          ↓
（上から下にのみ依存可能）
```

| Layer | 役割 |
|-------|------|
| pages | ページコンポーネント（Inertia が読み込む） |
| widgets | 複合 UI ブロック（Header, Sidebar など） |
| features | ユーザーアクション（認証、検索など） |
| entities | ビジネスエンティティ（Item, User など） |
| shared | 共通基盤（UI, lib, config） |

### 用語

| 用語 | 説明 | 例 |
|------|------|---|
| Layer | 責務の階層 | pages, widgets, features, entities, shared |
| Slice | Layer 内の機能単位 | features/**auth**, entities/**item** |
| Segment | Slice 内の分類 | ui/, model/, api/, lib/ |

### 依存ルール

```
✅ www/features → common/entities  （上→下、OK）
✅ www/entities → common/shared    （上→下、OK）
✅ www/shared   → common/shared    （同レイヤー共通、OK）
❌ www/shared   → common/entities  （下→上、NG）
```

## 設定ファイル

### config/vite.json

```json
{
  "all": {
    "sourceCodeDir": "app/frontend",
    "watchAdditionalPaths": []
  },
  "development": {
    "autoBuild": true,
    "publicOutputDir": "vite-dev",
    "port": 3036
  },
  "production": {
    "ssrBuildEnabled": true
  }
}
```

### vite.config.ts

```typescript
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'
import RubyPlugin from 'vite-plugin-ruby'
import path from 'path'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    RubyPlugin(),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'app/frontend'),
    },
  },
})
```

### tsconfig.app.json（パスエイリアス）

```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["app/frontend/*"]
    }
  },
  "include": ["app/frontend"]
}
```

### config/routes.rb

```ruby
Rails.application.routes.draw do
  # Admin サブドメイン
  constraints subdomain: /^(?:.*)admin(\.|$)/ do
    scope module: :admin do
      root "dashboard#index", as: :admin_root
    end
  end

  # www サブドメイン
  constraints subdomain: /^(www\.?)?$/ do
    scope module: :www do
      root "home#index", as: :www_root
    end
  end

  # デフォルト
  root "www/home#index"
end
```

### config/environments/development.rb

```ruby
# localhost でサブドメインを認識させる
config.action_dispatch.tld_length = 0
```

## Import パスの例

```tsx
// 共通 UI
import { Button, Card } from '@/common/shared/ui'

// 共通エンティティ
import { ItemCard, type Item } from '@/common/entities/item'

// www 固有
import { WwwLayout } from '@/www/shared/layouts'

// admin 固有
import { AdminLayout } from '@/admin/shared/layouts'
```

## スタイリング

### ファイル構成

各サブドメインの `styles/` ディレクトリには以下の2ファイルを配置：

- `tailwind.css` - Tailwind CSS の import（純粋な CSS）
- `global.scss` - テーマ・カスタムスタイル（SCSS）

```tsx
// entrypoints/www.tsx
import '../www/shared/styles/tailwind.css'
import '../www/shared/styles/global.scss'
```

### テーマ切り替え（CSS 変数 + SCSS）

```scss
// www/shared/styles/global.scss
@use 'sass:color';

$primary: #2563eb;  // 青系

:root {
  --color-primary: #{$primary};
}

// admin/shared/styles/global.scss
@use 'sass:color';

$primary: #059669;  // 緑系

:root {
  --color-primary: #{$primary};
}
```

### CSS Modules（SCSS）

コンポーネント単位でスコープされたスタイルを定義：

```scss
// button.module.scss
.button {
  padding: 0.5rem 1rem;
  border-radius: 0.375rem;

  &:disabled {
    opacity: 0.5;
  }
}

.primary {
  background-color: var(--color-primary);

  &:hover:not(:disabled) {
    opacity: 0.9;
  }
}
```

```tsx
// button.tsx
import clsx from 'clsx'
import styles from './button.module.scss'

export function Button({ variant = 'primary', className }) {
  return (
    <button className={clsx(styles.button, styles[variant], className)}>
      ボタン
    </button>
  )
}
```

## SSR（Server-Side Rendering）

### 開発環境

開発環境では SSR は無効（`ssrBuildEnabled` が `production` のみ）。

### 本番環境

```bash
# SSR ビルド
bin/vite build --ssr

# SSR サーバー起動
bin/vite ssr
```

`Procfile` に追加：

```
web: bin/rails server
ssr: bin/vite ssr
```

## 新しいサブドメインを追加する場合

例：`blog` サブドメインを追加

1. **フロントエンド**
   ```
   app/frontend/blog/
   ├── pages/
   ├── shared/
   │   ├── layouts/
   │   └── styles/
   ```

2. **エントリーポイント**
   ```
   app/frontend/entrypoints/blog.tsx
   ```

3. **コントローラー**
   ```
   app/controllers/blog/base_controller.rb
   ```

4. **レイアウト**
   ```
   app/views/layouts/blog.html.erb
   ```

5. **ルーティング**
   ```ruby
   constraints subdomain: /^(?:.*)blog(\.|$)/ do
     scope module: :blog do
       root "posts#index", as: :blog_root
     end
   end
   ```
