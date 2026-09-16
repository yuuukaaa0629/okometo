# ごはんタイプ診断

「あなたは、何ごはん？」— 熊本の家族農家ブランド「お米とより」のエンタメ性格診断 Web アプリです。

---

## よく変更する項目

React や TypeScript の知識がなくても、以下のファイルを編集するだけで主な変更ができます。

---

### 1. 質問を変更する方法

**ファイル:** `src/data/questions.ts`

各質問は以下の形式で書かれています：

```ts
{
  id: 1,
  axis: 'E_I',     // 変更しないでください（軸の種類）
  text: '質問文',
  optionA: '選択肢A',
  optionB: '選択肢B',
  aIsFirst: true,  // 変更しないでください（採点方向）
}
```

`text`（質問文）と `optionA` / `optionB`（選択肢）を自由に書き換えてください。  
`axis` と `aIsFirst` は採点ロジックに関わるため変更しないでください。

---

### 2. 診断結果の文章を変更する方法

**ファイル:** `src/data/types.ts`

各タイプのデータは以下の形式です：

```ts
{
  id: 'INFJ',                  // 内部キー（変更不要）
  name: '炊き込みごはんさん',
  prefix: '想いを秘めた',
  catchphrase: '見た目は落ち着いてる。頭の中は具だくさん。',
  description: '説明文...',
  imagePath: '/assets/characters/takikomi.webp',
  accentColor: '#5C8A3C',       // カードのテーマカラー
  bgGradient: 'from-green-50 to-emerald-100', // 変更不要
  e_or_i: 'I', s_or_n: 'N', t_or_f: 'F', j_or_p: 'J', // 変更不要
}
```

`name` / `prefix` / `catchphrase` / `description` / `accentColor` を自由に変更できます。

---

### 3. キャラクター画像を差し替える方法

1. 画像ファイルを準備する（`.webp` または `.png` 推奨、正方形、400×400px 以上）
2. `public/assets/characters/` フォルダに置く
3. `src/data/types.ts` の `imagePath` を変更する

```ts
imagePath: '/assets/characters/takikomi.webp',
// ↓ 差し替え例
imagePath: '/assets/characters/takikomi-v2.webp',
```

画像が見つからない場合は自動的に絵文字プレースホルダーが表示されます。

---

### 4. EC サイト URL を変更する方法

**ファイル:** `src/data/config.ts`

```ts
EC_URL: 'https://okometo.base.shop',
// ↑ ここを変更するだけでOK
```

---

### 5. PC 背景画像を変更する方法

**ファイル:** `src/components/layout/AppLayout.tsx`

`BackgroundDecoration` 関数内の絵文字を画像に差し替えてください：

```tsx
// 現在（絵文字プレースホルダー）
<div className="text-8xl mb-8">🌾</div>

// 画像に変更する場合
<img src="/assets/backgrounds/inaho.webp" alt="" className="w-32 opacity-30" />
```

画像ファイルは `public/assets/backgrounds/` に置いてください。

---

### 6. ブランドカラー等を変更する方法

**ファイル:** `src/index.css`（CSS 変数）と `src/data/config.ts`

```css
/* src/index.css の :root セクション */
--color-brand-primary: #5C8A3C;   /* メインの緑色 */
--color-brand-secondary: #E8A020; /* 稲穂ゴールド */
--color-brand-accent: #F5F0E8;    /* 背景のベージュ */
```

ここを変更すると全体の色が一括で変わります。

---

### 7. ローカルで起動する方法

```bash
# 初回のみ（依存関係のインストール）
npm install

# 開発サーバーを起動
npm run dev
```

ブラウザで `http://localhost:5173` を開くと確認できます。

---

### 8. ビルドする方法

```bash
npm run build
```

`dist/` フォルダに本番用ファイルが生成されます。

ビルド結果をローカルで確認する場合：

```bash
npm run preview
```

---

### 9. 公開する方法

#### Netlify（おすすめ）

1. [Netlify](https://netlify.com) にアカウント登録
2. `dist/` フォルダをドラッグ＆ドロップでデプロイ

または GitHub と連携する場合：

- Build command: `npm run build`
- Publish directory: `dist`

`netlify.toml` を以下の内容で作成してください（SPA のルーティング対応）：

```toml
[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

#### Vercel

1. [Vercel](https://vercel.com) にアカウント登録
2. GitHub リポジトリを連携
3. Framework: `Vite` を選択
4. 自動デプロイ完了

#### GitHub Pages

```bash
npm run build
# dist/ の内容を gh-pages ブランチにプッシュ
```

---

## ディレクトリ構成（主要ファイル）

```
src/
├── data/
│   ├── config.ts     ← URL・ブランド情報・設定値（よく変更）
│   ├── questions.ts  ← 20問の質問データ（よく変更）
│   └── types.ts      ← 16タイプのキャラクターデータ（よく変更）
├── logic/
│   └── scoring.ts    ← 採点ロジック（通常変更不要）
├── store/
│   └── quizStore.ts  ← 状態管理（通常変更不要）
├── components/
│   ├── layout/       ← レイアウト関連
│   ├── ui/           ← 共通UIパーツ
│   ├── share/        ← シェア機能関連
│   └── analytics/    ← アクセス解析（後から追加）
└── pages/
    ├── TopPage.tsx
    ├── InstructionPage.tsx
    ├── QuizPage.tsx
    └── ResultPage.tsx

public/
├── assets/
│   ├── characters/   ← キャラクター画像（差し替え可）
│   ├── hero-top.webp ← トップ画像
│   ├── human.webp    ← 農家紹介画像
│   └── okometoyori-logo.webp ← ブランドロゴ
└── og-default.png    ← OGP画像（差し替え推奨）
```

---

## 技術スタック

| 用途 | ライブラリ |
|------|-----------|
| フレームワーク | React + Vite |
| 言語 | TypeScript |
| スタイリング | Tailwind CSS v4 |
| 状態管理 | Zustand（localStorage永続化）|
| アニメーション | Framer Motion（最小限）|
| ルーティング | React Router v7 |
| 結果画像生成 | html2canvas |

---

## ライセンス・注意事項

- 本診断はMBTI公式診断ではありません
- 質問文・タイプ名・説明文はすべて独自のものです
- 商用利用前提で作成しています
