# works

miz の作品集です。冬の夜を背景に、作品とその作り方を紹介しています。

- 公開先: https://miz1955a6.github.io/works/
- 技術: Vite、React 19、TypeScript、React Router
- 品質: ESLint（typescript-eslint strict）、Prettier、Vitest + Testing Library、GitHub Actions

## ページ

| URL               | 内容                                                                                                                  |
| ----------------- | --------------------------------------------------------------------------------------------------------------------- |
| `/`               | トップ。Canvas 2D で描いた冬の夜（雪・月・雪山）と、区分ごとの作品の目録                                              |
| `/projects`       | 作品の目録（主な作品 → そのほかの作品）                                                                               |
| `/projects/:slug` | 作品ページ（一言 → 画面 → 概要 → 使った技術 → 設計図 → 設計で決めたこと → 役割 → 作り方 → 品質 → 確かめて直したこと） |
| `/process`        | 作り方（4つの進め方）                                                                                                 |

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

- `tier`: `featured`（主な作品）/ `listed`（そのほかの作品）。並び順は works.ts の配列の順（そのほかは見どころの多い順）
- `links` に入れたものだけがページに出ます（公開中のデモ、公開したリポジトリ）。リンクがある作品には目録で demo の印が付きます
- `demo` にはサイト内に置いたデモ（`public/demo/<slug>/`）のパスを書きます
- 数字はリポジトリの記録から取っています。「約」が付くテスト数は数えた概数なので、実行して確定させたら書き換えてください

作り方のページは `src/data/process.ts` です。背景の景色は `src/components/WinterSky.tsx`（計算は `src/lib/winter.ts`）にあります。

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

- 最初の1つが大きく表示されます。操作の動画（mp4）を先頭に置くと、音なしで繰り返し再生されます（「視差効果を減らす」設定の人には止めて操作ボタンを出します）
- 撮影はダミーデータ・サンプルデータだけで行います。実データ・社名・API キー・個人情報が映らないようにしてください
- テストが、`media` のファイルが `public/` に実在するかを確かめます

### 設計図を足す・直す

`src/data/diagrams.ts` に作品の slug ごとに書きます。`layers`（構成図。上から下へ段を積む）と `flow`（流れ。左から右へ矢印でつなぐ）の2種類で、配置は `src/lib/diagram.ts` が画面の幅に合わせて計算し、`src/components/DiagramFigure.tsx` が SVG で描きます。

## 公開（GitHub Pages）

1. GitHub のリポジトリで **Settings → Pages → Build and deployment → Source** を **GitHub Actions** にする
2. `main` に push すると `.github/workflows/deploy.yml` が検査・ビルドして公開する（Actions タブから手動実行も可）

ビルド時の base パスはリポジトリ名から自動で決まります（`/works/`）。`<user>.github.io` リポジトリへ移すときは、ワークフローの `BASE_PATH` を `/` にしてください。

GitHub Pages は SPA のルーティングに対応していないため、`index.html` を `404.html` にコピーして、直接開いた URL（例: `/works/projects/punchlog`）でもページが出るようにしています。
