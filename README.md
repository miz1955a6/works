# works

AI コーディングエージェントと作った作品と、その進め方を紹介するサイトです。

- 公開先: https://miz1955a6.github.io/works/
- 技術: Vite、React 19、TypeScript、React Router
- 品質: ESLint（typescript-eslint strict）、Prettier、Vitest + Testing Library、GitHub Actions

## ページ

| URL                      | 内容                                                                                     |
| ------------------------ | ---------------------------------------------------------------------------------------- |
| `/`                      | トップ。Canvas 2D の夜空と花火、主な作品4件                                              |
| `/projects`              | 作品一覧（主な作品 → そのほか → 紹介のみ）                                               |
| `/projects/:slug`        | 作品ページ（一言 → 画面 → 概要 → 使用技術 → 設計 → 役割 → AIの使い方 → 品質 → 直した例） |
| `/ai-driven-development` | AI駆動開発の進め方                                                                       |

## 開発

```sh
npm ci
npm run dev        # http://localhost:5173/
npm run check      # Prettier・ESLint・型検査・テストをまとめて実行
npm run build      # dist/ に出力
```

サブパスでの見え方を確かめるときは `BASE_PATH=/works/ npm run build && npm run preview` で確認できます。

## 作品を追加・編集する

作品の内容はすべて `src/data/works.ts` にあります（型は `src/data/types.ts`）。

- `tier`: `featured`（主な作品）/ `listed`（そのほか）/ `introOnly`（紹介のみ）
- 並び順は配列の順です
- `links` に入れたものだけがページに出ます。リポジトリを公開したら、ここに GitHub のリンクを足してください
- 数字はリポジトリの記録から取っています。「約」が付くテスト数は数えた概数なので、実行して確定させたら書き換えてください

AI駆動開発のページは `src/data/aiDev.ts` です。

### スクリーンショット・GIF・動画を足す

1. `public/works/<slug>/` にファイルを置く
2. その作品の `media` に追加する

```ts
media: [
  { kind: 'image', src: 'works/punchlog/dashboard.webp', alt: '月次集計の画面', caption: '月次集計' },
  { kind: 'video', src: 'works/yoigatari/demo.mp4', alt: '宵語りのプレイ動画' },
],
```

画面が無い作品は、`npm run dev` のときだけ差し込み先の枠が出ます（公開版には出ません）。

## 公開（GitHub Pages）

1. GitHub のリポジトリで **Settings → Pages → Build and deployment → Source** を **GitHub Actions** にする
2. `main` に push すると `.github/workflows/deploy.yml` が検査・ビルドして公開する（Actions タブから手動実行も可）

ビルド時の base パスはリポジトリ名から自動で決まります（`/works/`）。`<user>.github.io` リポジトリへ移すときは、ワークフローの `BASE_PATH` を `/` にしてください。

GitHub Pages は SPA のルーティングに対応していないため、`index.html` を `404.html` にコピーして、直接開いた URL（例: `/works/projects/punchlog`）でもページが出るようにしています。
