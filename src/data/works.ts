import type { Work } from './types'

/**
 * 掲載する作品。並び順はこの配列の順（区分ごとに先頭から並ぶ）。
 * 数字は各リポジトリの記録から取った。「約」が付くものはテストコードを数えた概数で、公開前に実行して確定させる。
 */
export const works: Work[] = [
  {
    slug: 'punchlog',
    title: 'PunchLog',
    subtitle: '中小企業向けの勤怠管理',
    tier: 'featured',
    thumb: 'works/punchlog/thumb.webp',
    tagline:
      '打刻から承認・月次締め・客先常駐の請求ビューまで、「業務アプリとしての正しさ」を重視して作った勤怠管理アプリ。',
    summary: [
      '中小企業の勤怠管理を想定し、打刻、修正申請と上長承認、月次集計（法定内外・深夜・60時間超）、月次締め、給与連携CSV、監査ログ、客先常駐（SES）のアサインと勤務表CSVを実装しました。',
      '有給・シフト・給与計算は、あえて範囲外にしています。',
    ],
    tech: [
      'Laravel 13',
      'PHP 8.5',
      'Inertia.js 3',
      'React 19',
      'TypeScript',
      'Tailwind CSS 4',
      'shadcn/ui',
      'Laravel Fortify（パスキー・2FA）',
      'PostgreSQL',
      'Pest',
      'Vitest',
      'Larastan level 8',
      'Docker',
    ],
    decisions: [
      '打刻イベントを唯一の事実とし、集計値は保存しない。修正の承認は「打刻の全置換」として扱う（ADR-0003）',
      '時刻は UTC で保存し、勤務日と深夜は JST で判定する（ADR-0005）',
      '法定内外は日8時間・週40時間の順で判定し、丸めは通達に沿った月次30分単位だけを許す（ADR-0008）',
      '給与用と請求用を、同じ打刻からの2つのビューとして出す。社員に二重入力させない（ADR-0007）',
      '締めは PostgreSQL のアドバイザリロックで月単位に直列化し、承認は楽観ロックで守る',
    ],
    role: [
      'AIが作業を止めて自分に判断を求める条件を決めた（設計判断を覆すとき、範囲を増減するとき、CI の失敗を2回続けて直せないとき）',
      'CI 設定や運転ルールなど、保護したパスに触れる PR は自分が手動でマージする',
      'main への直接 push、履歴の書き換え、データの破棄は、必ず自分が確認する',
      '実装の1周ごとに報告を受け、次へ進めるかを指示する',
    ],
    media: [
      {
        kind: 'image',
        src: 'works/punchlog/dashboard.webp',
        alt: '打刻画面。勤務中の表示と、休憩開始・退勤のボタン',
        caption: '打刻（デモ用の架空の社員）',
      },
      {
        kind: 'image',
        src: 'works/punchlog/approvals.webp',
        alt: '承認待ちの修正申請。変更前と変更後の打刻を並べて表示',
        caption: '修正申請の承認',
      },
      {
        kind: 'image',
        src: 'works/punchlog/closings.webp',
        alt: '月次締めの画面。未承認の申請や退勤打刻の無い勤務を警告',
        caption: '月次締め',
      },
      {
        kind: 'image',
        src: 'works/punchlog/mobile.webp',
        alt: 'スマホ幅の打刻画面',
        caption: 'スマホ',
      },
    ],
    ai: {
      tools: ['Claude Code'],
      description: [
        '1 Issue = 1 PR の流れを回しました。実装は TDD（テストを先に書き、失敗を確かめてから実装）です。',
        'PR の前に、境界値を探すレビュー用サブエージェントと /code-review に通し、指摘を直してからマージしました。探索・並列実装と批判的レビューでモデルを使い分けています。',
        'ルールは CLAUDE.md と開発プロセス文書にまとめ、各ルールに「機械が止める / 検出だけする / 人が守る」の印を付けました。',
      ],
    },
    quality: [
      'テスト: Pest 338件 + Vitest 67件（振り返り文書の記録時点）',
      'PHPStan level 8 を baseline・ignore なしで維持',
      'CI は SQLite と PostgreSQL の2ジョブ。SQLite では検証できない制約と SQL の方言差を拾うため',
      '50名×1年分のデータでクエリ本数を実測し、「社員数に比例しない」ことをテストで固定',
      'サーバの props と TypeScript の型を tsc で突き合わせ、配色のコントラスト比もテストで検査',
    ],
    fixes: [
      'AIが書いた振り返りの初稿に、確認していない断定が10件以上あった（PR数、レビュー指摘数など）。別のレビューに通して見つかり、すべて直した',
      '画面の文言「解消しないと月次締めができません」が実装と食い違っていた。README の「給与CSV 1クエリ」も実測は3だった。どちらも直し、以後は主張をテストの形にする方針にした',
      '性能計測が、設定の漏れで対象0件を測っていた。「壊したら検出できるか」を先に確かめるルールを足した',
      '依頼していない道具（スクリーンショット基盤）をAIが作った件を、「判断は人に聞くべきだった」と記録した',
    ],
    sources: ['ADR 10本', 'docs/dev-process.md', 'docs/retrospective.md'],
  },
  {
    slug: 'untrodden',
    title: 'untrodden',
    subtitle: '歩いた道を塗る散歩アプリ',
    tier: 'featured',
    thumb: 'works/untrodden/thumb.webp',
    tagline: '歩いた道を地図に塗り、近所のまだ歩いていない道を見つけられる iPhone 向けの PWA。',
    summary: [
      '散歩の軌跡を道路に当てはめて、交差点ごとの区間単位で塗ります。近所（500m / 1km / 2km）の踏破率、約250m四方のマスの「制覇」、未踏の道への道案内、GPX の取り込みと書き出し、オフライン記録に対応しました。',
      'サーバーを持たず、記録は端末の外に出ません。',
    ],
    tech: [
      'TypeScript',
      'React',
      'Vite',
      'vite-plugin-pwa',
      'MapLibre GL JS',
      'OpenStreetMap（Overpass API）',
      'Web Worker（Comlink）',
      'IndexedDB（Dexie）',
      'Flatbush',
      'Vitest',
      'GitHub Pages',
    ],
    links: [
      { label: 'アプリを開く', url: 'https://miz1955a6.github.io/untrodden/' },
      { label: 'GitHub', url: 'https://github.com/miz1955a6/untrodden' },
    ],
    media: [
      {
        kind: 'image',
        src: 'works/untrodden/demo.gif',
        alt: '散歩を記録すると歩いた道が塗られ、終了すると結果画面でマスの制覇が出る',
        caption: 'デモ（海の上に置いた架空の町で撮影）',
      },
      {
        kind: 'image',
        src: 'works/untrodden/recording.webp',
        alt: '記録中。歩いた道が塗られていく',
        caption: '記録中',
      },
      {
        kind: 'image',
        src: 'works/untrodden/result.webp',
        alt: '散歩の結果。新しく塗った区間とマスの制覇',
        caption: '散歩の結果',
      },
      {
        kind: 'image',
        src: 'works/untrodden/guide.webp',
        alt: 'あと3区間で制覇できるマスへの道案内',
        caption: '未踏の道への道案内',
      },
    ],
    decisions: [
      '依存を ui → app → infra / worker → core の一方向に限り、ESLint で守らせた',
      '塗り判定・集計・経路探索は React に依存しない純粋な TypeScript にし、Web Worker で動かす',
      'プライバシーを守るため、デモ動画とスクリーンショットは海の上に置いた架空の町で、偽の位置情報を流して撮った',
    ],
    role: [
      '自分が使う道具として企画し、前提（iPhone の PWA、サーバーを置かない、データは端末の中だけ）を決めた',
      'iPhone 実機で確かめる手作業の確認表（R-01〜R-16）を用意した',
    ],
    ai: {
      tools: ['Claude Code'],
      description: [
        'Claude Code で開発しました。ブランチは feat/ fix/ などの種別で切り、1ブランチ1目的で PR にしています。',
        '仕様を変える PR では、設計書（docs/design/ の7本）も同じ PR で直すルールにしました。',
      ],
    },
    quality: [
      'テスト 約240件（Vitest。Worker の結合テストは fake-indexeddb）',
      'PR ごとの CI と、公開前に同じ検査を通すデプロイ',
      'iPhone 実機での手作業の確認表（docs/quality.md）',
    ],
    sources: ['docs/design/concept.md', 'docs/quality.md', 'docs/device-check.md'],
  },
  {
    slug: 'picture-editor',
    title: 'PictureEditor',
    subtitle: '端末内で完結する画像エディタ',
    tier: 'featured',
    thumb: 'works/picture-editor/thumb.webp',
    tagline:
      '説明画像やSNS用の画像を、少ない操作で整えるブラウザの画像エディタ。画像はサーバーに送らない。',
    summary: [
      '画像の取り込み、切り抜き、色調整、文字・図形・矢印・モザイク・ぼかし、画像の重ね合わせ、Undo、保存と再開、用途に合わせた出力を実装しました。',
      '日本語の禁則処理と英単語の折り返しにも対応しています。',
    ],
    status:
      '主な編集機能は実装済みです。iPhone・Android の実機での受け入れ確認と、一般公開が残っています。',
    tech: [
      'TypeScript',
      'React',
      'Konva（react-konva）',
      'Zustand',
      'Zod',
      'Dexie（IndexedDB）',
      'fflate',
      'Vite',
      'Vitest',
      'Playwright',
    ],
    decisions: [
      '編集データを UI から独立させ、元画像を含む ZIP と IndexedDB に保存する。保存形式は v1 から v10 まで、旧形式の移行を保ちながら更新した',
      'スマホを設計対象に入れ、初期版で基本加工を完了できる範囲にした（ADR-0004）',
      'ブラウザ間でフォントの組版が最大4pxずれる問題を、比較実験で原因を絞り、別IDの「字間固定版」として互換性を保ったまま追加した（ADR-0019）',
    ],
    role: [
      '方向性の決定と、スマホ対応を範囲に入れる判断',
      'マージの承認',
      'iPhone 実機での確認と、UI の具体的な変更指示',
    ],
    media: [
      {
        kind: 'video',
        src: 'works/picture-editor/editing.mp4',
        alt: 'サンプル画像に色調整と文字を加える操作',
        caption: '操作の様子（サンプル画像）',
      },
      {
        kind: 'image',
        src: 'works/picture-editor/editor.webp',
        alt: '編集画面。中央に画像、右に調整の項目',
        caption: '編集画面',
      },
      {
        kind: 'image',
        src: 'works/picture-editor/export.webp',
        alt: '書き出し画面。形式と大きさを選ぶ',
        caption: '書き出し',
      },
      {
        kind: 'image',
        src: 'works/picture-editor/mobile.webp',
        alt: 'スマホ幅の編集画面',
        caption: 'スマホ',
      },
    ],
    ai: {
      tools: ['Codex'],
      description: [
        'AIは計画から次の作業を選び、実装・テスト・失敗の切り分け・文書・PR準備まで行いました。',
        '開発記録には「文字の禁則処理・英単語単位の折り返しの依頼に基づき実装」のように、どの依頼から来た変更かが残るようにしています。',
      ],
    },
    quality: [
      'E2E 585件の全件実行（Chromium・Firefox・WebKit とスマホ2種のエミュレーション。2026-09-22 時点の記録）',
      '組版32条件の比較',
      '品質基準・受け入れ台帳・性能予算を文書化し、テストの成功範囲と未確認事項を分けて記録',
    ],
    fixes: [
      'iPhone で試したところ、通常の写真が開けず作業領域も狭かった。縮小読込とパネルの調整を加えさせ、写真が開けることを自分で再確認した',
      'AIが付けたパネルのつまみを、自分の要望で2回作り直した（開閉ボタン兼用 → 見出し中央のドラッグ領域）',
      'フォントの試行変更は、実験で裏付けが取れるまで製品から戻した',
    ],
    sources: ['ADR 19本', '開発の振り返り記録'],
  },
  {
    slug: 'code-analyser',
    title: 'CodeAnalyser',
    subtitle: 'Laravel のコード読解を助けるツール',
    tier: 'listed',
    thumb: 'works/code-analyser/thumb.webp',
    tagline:
      'Laravel + Inertia + React のアプリを解析し、画面・ルート・コードのつながりを見せて、コードを読む学習を助けるツール。',
    summary: [
      'PHP と TypeScript / JavaScript の定義と参照を抽出し、Laravel のルート、Inertia のページ・props・フォーム送信、Policy、Model の書き込み、HTTP テストの対応を結び付けて SQLite に保存します。',
      '読解画面ではカタログ・関係図・根拠のコード・逆引きを見られ、段階的なヒント付きの読解ガイドもあります。読解の依頼文を書き出して Codex / Claude Code に渡し、結果の JSON を取り込む機能もあります。',
    ],
    tech: [
      'TypeScript',
      'Node.js 22（組み込み SQLite）',
      'PHP（nikic/php-parser）',
      'Zod',
      'Docker Compose',
      'Playwright',
    ],
    decisions: [
      '解析対象のアプリを実行せず、依存ファイルとソースだけを読む',
      '検出結果に根拠と不確実性を含める',
      '公式 Starter Kit の実際の生成物で対応範囲を検証した',
    ],
    role: [
      '要件として「APIキーによる直接接続とローカルLLMは採用しない」「AIなしの基本機能を維持する」「コードの自動修正はしない」を決めた',
      'AIに渡す資料は、利用者が確認して選んだ範囲だけにする、という送信範囲の方針を決めた',
    ],
    media: [
      {
        kind: 'image',
        src: 'works/code-analyser/workspace.webp',
        alt: '読解ワークスペース。カタログ、関係図、根拠のコードを並べた画面',
        caption: '読解ワークスペース（検証用のサンプルアプリを解析）',
      },
      {
        kind: 'image',
        src: 'works/code-analyser/learning.webp',
        alt: '読解ガイド。問いに対して段階的なヒントを開き、答えを書く画面',
        caption: '読解ガイド',
      },
    ],
    ai: {
      tools: ['Codex'],
      description: [
        'AGENTS.md で運用しました。意味のまとまりごとに差分を確認・検証してコミットし、ローカルコミットまではAIに任せ、push は指示があるときだけにしています。',
        'ステップ0〜6を、それぞれ実装・検証記録を残しながら進めました。',
        '作るもの自体も AI と組み合わせる設計で、読解の依頼文を AI に渡し、根拠付きの結果 JSON を取り込んで根拠と照合します。',
      ],
    },
    quality: ['テスト 約275件', 'Docker 上の E2E', 'ステップごとの実装・検証記録'],
    sources: ['docs/initial-requirements.md', 'docs/step-*.md'],
  },
  {
    slug: 'natsu-yoi',
    title: '夏宵',
    subtitle: 'natsu-yoi',
    tier: 'listed',
    thumb: 'works/natsu-yoi/thumb.webp',
    tagline:
      '花火が上がり、スクロールとともに夜が更けていく「宴のあと」がテーマのポートフォリオトップ。',
    summary: [
      '花火・山並み・水面の映り込み・蛍を、Canvas 2D の自作エンジンで描きます。場面は湖畔・縁側・遠花火・浜辺・祭の5つで、訪れるたびに変わります。夜空をタップすると、その位置に花火が上がります。prefers-reduced-motion にも対応しました。',
      '小作品として、灯籠流し、架空の旅館の管理画面「Kumo Dashboard」（楽観的更新、不安定な通信の再現）、季語のしおり（天気と二十四節気）を収めています。',
    ],
    tech: [
      'Vite',
      'React 19',
      'TypeScript',
      'Canvas 2D（React に依存しない自作エンジン）',
      'TanStack Query / Table',
    ],
    media: [
      {
        kind: 'video',
        src: 'works/natsu-yoi/scroll.mp4',
        alt: '花火の上がる夜の湖から、作品の一覧へ下りていく様子',
        caption: 'スクロールの様子',
      },
      {
        kind: 'image',
        src: 'works/natsu-yoi/hero.webp',
        alt: '夜の湖に花火が上がるトップ画面',
        caption: 'トップ',
      },
      {
        kind: 'image',
        src: 'works/natsu-yoi/works.webp',
        alt: '祭の夜店を背景にした作品一覧',
        caption: '作品の章（掲載作品は架空）',
      },
    ],
    ai: {
      tools: ['Claude Code'],
      description: [
        '場面ごとのスクリーンショットをコミットし、見た目を確かめながら作り直しました（例: 灯籠流しの舞台を山あいの川辺に変更、縁側の松を描き直し）。',
      ],
    },
  },
  {
    slug: 'kotodama-tower',
    title: '言霊の塔',
    subtitle: 'kotodama-tower',
    tier: 'listed',
    thumb: 'works/kotodama-tower/thumb.webp',
    tagline: '日本語ローマ字タイピングの上達を目的にした、リズムゲーム要素のあるローグライク。',
    summary: [
      '全100階の塔を階ごとに選んで挑み、各階の主をタイピングで倒します。ローマ字の複数の打ち方を受け付ける自作エンジン、拍に合わせると貯まる FEVER、150種のアイテム図鑑と装備、4段階の難易度があります。',
      'ビルドすると、依存のない1つの HTML ファイルになります。',
    ],
    tech: ['TypeScript', 'Vite（vite-plugin-singlefile）', 'Vitest', 'Web Audio API'],
    decisions: [
      '速く打つ人ほど「拍を待つ」が得になる逆転を見つけ、速度（SPEED）とリズム（JUST）の評価を分けた',
      '短い時間で遊べて苦手な階を練習できるよう、通しのランから「階を選ぶ」方式に切り替えた',
      '腕前の異なる4人のプレイヤーを模したシミュレーターで難易度を測り、上級者が序盤で詰まる設定は却下した',
    ],
    media: [
      {
        kind: 'video',
        src: 'works/kotodama-tower/battle.mp4',
        alt: '表示された言葉をローマ字で打って敵を倒していく様子',
        caption: '1階の戦闘',
      },
      {
        kind: 'image',
        src: 'works/kotodama-tower/title.webp',
        alt: 'タイトル画面',
        caption: 'タイトル',
      },
      {
        kind: 'image',
        src: 'works/kotodama-tower/battle.webp',
        alt: '階を制圧した後の評価とアイテムの選択',
        caption: '制圧後の報酬',
      },
    ],
    ai: {
      tools: ['Claude Code'],
      description: [
        '調整はヘッドレスのシミュレーターで計測してから行い、見た目は複数案から選びました。レビュー役の指摘を番号付きで直した記録もコミットに残っています。',
      ],
    },
    quality: ['テスト 約200件（ローマ字エンジン・計算の純粋関数）', '自動プレイによるバランス検証'],
    sources: ['docs/design-history.md'],
  },
  {
    slug: 'book-management-system',
    title: '図書管理システム',
    subtitle: 'book-management-system',
    tier: 'listed',
    tagline: '小さな図書室の運用を想定し、本番運用の手順まで整えた図書管理アプリ。',
    summary: [
      '管理者向けに利用者の発行と停止、蔵書と現物の登録、CSV一括登録、ISBNからの書誌取得、貸出・返却・紛失の訂正を実装しました。利用者は蔵書検索と自分の貸出を確認できます。貸出ルール（1人5冊・14日・期限超過中は停止）を持ちます。',
      'バックアップと復元、障害からの回復、切り戻し、容量の計測、運用者の訓練環境まで、検証手順を文書と専用の Docker 構成で用意しました。',
    ],
    tech: [
      'Laravel',
      'Inertia',
      'React',
      'TypeScript',
      'PostgreSQL 17',
      'Docker Compose',
      'PHPStan',
      'Playwright',
      'AWS（デプロイ設計とコスト見積もり）',
    ],
    role: [
      '「第1段階は機能を優先し、網羅的なテストと CI は第2段階に分ける」「権限・貸出ルール・DB制約は第1段階から」という進め方を決めた',
      'バックアップ管理の初版の範囲など、運用の判断をした',
    ],
    ai: {
      tools: ['Codex'],
      description: [
        'AGENTS.md で運用しました。工程ごとに差分を確認・検証してからコミットし、毎回ロードマップの進捗と検証結果を更新させました。',
        '報告には「変更内容・実施した検証・未確認事項・コミットID」を必ず含めさせています。',
      ],
    },
    quality: ['テスト 約120件（PHP）+ Playwright', '段階ごとの検証記録'],
  },
  {
    slug: 'ts-lecture',
    title: 'TypeScript 入門',
    subtitle: 'PHP経験者向けの自習教材',
    tier: 'featured',
    thumb: 'works/ts-lecture/thumb.webp',
    tagline: 'PHP を学んだ人が、講師なしで TypeScript のコードを読めるようになるための教材。',
    summary: [
      '基礎編・本編・実践編・React 編の構成で、各章を「説明 → 動く例 → 予測 → 確かめる → 少し直す → 書く」の順に進めます。演習はテストと型チェックで自分で答え合わせできます。HTML 版も生成します。',
    ],
    tech: ['TypeScript', 'Node.js（node --test）', 'Vite', 'React', 'oxlint'],
    decisions: [
      '本編は要点とコード例に絞り、網羅はしない。詳しい解説は JavaScript Primer とサバイバルTypeScript の該当ページへ案内する',
      'PHP との比較は「PHPでは」のコラムにだけ書き、本文は PHP を知らなくても成り立つようにした（将来、比較を外した版も作れる）',
      'PHP の型宣言との違いである「型は実行時に消える」を、教材全体の軸として繰り返し扱う',
      '答え合わせは実務と同じく、テストと型チェックを別のコマンドにした（途中は npm test、最後に npm run check）',
      '本文に載せる実行結果とエラーの文言は、実際に実行して得たものだけにする',
      '受講者には作成用のリポジトリではなく、書き出した配布用のリポジトリを渡す',
    ],
    role: [
      '読者像と章の方針を決めた（例: 「全体を通してシンプルに書く」「PHPのコラムは1か月学んだ人に分かる内容だけにする」）',
    ],
    media: [
      {
        kind: 'image',
        src: 'works/ts-lecture/top.webp',
        alt: '教材サイトのトップ。左に章の一覧',
        caption: '教材サイト',
      },
      {
        kind: 'image',
        src: 'works/ts-lecture/chapter.webp',
        alt: '本編 第2章 型の基本のページ。コード例と型の表',
        caption: '本編 第2章',
      },
    ],
    ai: {
      tools: ['Claude Code'],
      description: [
        '執筆を任せるときは毎回 CLAUDE.md を読ませ、研修生役には設計文書を読ませないようにしました。',
      ],
    },
    quality: [
      'npm run verify で、本文のコード例の実行結果・型エラーの文言・解答例の合格・章をまたぐ参照を機械で照合',
      'AIに「研修生役」を演じさせて教材だけで解かせ、食い違い・詰まりを章ごとに数えた。食い違い0・詰まり0が2回続いたら、その章の検証を終える',
      '研修生役では代わりにならない「実物の道具の表示・見た目・読む負担」は、人が1章15分で点検',
    ],
    fixes: [
      '研修生役のテストで、章の冒頭の要点に答えを書くと予測問題が成り立たないと分かり、執筆ルールを改めた',
    ],
  },
  {
    slug: 'laravel-handson',
    title: 'Laravel 13 ハンズオン連載',
    subtitle: 'PHP経験者向けの連載教材',
    tier: 'listed',
    thumb: 'works/laravel-handson/thumb.webp',
    tagline:
      'PHP経験者が、1つのタスク管理アプリを育てながら Laravel を学ぶ連載教材（全40回ほど）。',
    summary: [
      '基礎編（作る）→ 発展編（テストを安全網に育てる）→ 実務力編（他人のコード・負荷・セキュリティ）→ フロントエンド編（React + Inertia）の構成です。Docker（nginx + PHP-FPM + MySQL）を前提にしています。',
    ],
    tech: ['Laravel 13', 'PHP', 'MySQL', 'Docker', 'React', 'Inertia'],
    media: [
      {
        kind: 'image',
        src: 'works/laravel-handson/tasks.webp',
        alt: '教材で作るタスク管理アプリの一覧画面',
        caption: '教材で作るアプリ（ダミーデータ）',
      },
      {
        kind: 'image',
        src: 'works/laravel-handson/validation.webp',
        alt: 'タスク作成フォームで入力エラーが出た画面',
        caption: '入力の検証',
      },
    ],
    ai: {
      tools: ['Claude Code'],
      description: [
        '教材のコードを実際に動かして検証したうえで、事前知識のない「白紙エージェント」に教材だけで進めさせ、記述と結果が一致するかを確かめました。',
      ],
    },
    quality: [
      '白紙エージェントによる検証で、TypeScript 編は29項目中27項目が一発で一致。フロントエンド編は35項目中2項目の相違を修正',
    ],
  },
  {
    slug: 'yoigatari',
    title: '宵語り',
    subtitle: 'yoigatari',
    tier: 'introOnly',
    thumb: 'works/yoigatari/thumb.webp',
    tagline: '夏の宵を舞台に、3Dの人型モデルを影絵として描くビジュアルノベル。',
    summary: [
      '背景は夏宵の Canvas 2D エンジンを広げたものです。立ち絵は VRM モデルを three.js で影絵として描き、向いている側の相手の顔を見る視線、花火の光が当たる側だけ光る縁、コードで作った浴衣・帯・下駄などを付けました。',
      'モデルは VRoid Hub の公開モデルを条件に従って使い、クレジットを記載しています。',
    ],
    tech: ['React 19', 'TypeScript', 'three.js', '@pixiv/three-vrm', 'Canvas 2D'],
    media: [
      {
        kind: 'image',
        src: 'works/yoigatari/title.webp',
        alt: '縁側から花火を眺めるタイトル画面',
        caption: 'タイトル',
      },
      {
        kind: 'image',
        src: 'works/yoigatari/scene.webp',
        alt: '縁側の人物と、会話の選択肢',
        caption: '選択肢',
      },
    ],
    ai: {
      tools: ['Claude Code'],
      description: ['全コミットを Claude Code と共同で作成しました。'],
    },
  },
  {
    slug: 'fxsim',
    title: 'FxSim',
    subtitle: 'FX の値動きリプレイと練習',
    tier: 'introOnly',
    thumb: 'works/fxsim/thumb.webp',
    tagline:
      'FX の過去の実ティックを「未来を見ずに」再生し、裁量トレードの練習と手法の検証をする自分用アプリ。',
    summary: [
      '過去の値動きを1ティックずつ再生し、その時点までの情報だけで売買を判断する練習ができます。',
    ],
    tech: [
      'TypeScript（strict）',
      'React',
      'Vite',
      'Web Worker',
      'IndexedDB',
      'lightweight-charts',
      'Vitest',
      'Playwright',
      'Stryker',
    ],
    decisions: [
      '未来の値が漏れないことを、注意ではなくエンジンの API の形で守った。now より後を返す関数を作らず、UI がデータ層を読めないことをアーキテクチャテストで止める（ADR-0005）',
      '価格は整数、時刻は UTC で扱う（ADR-0010）。セッションはイベント列で保存する（ADR-0009）',
      '純粋なエンジン / Worker / UI の3層に分けた（ADR-0012）',
    ],
    media: [
      {
        kind: 'video',
        src: 'works/fxsim/replay.mp4',
        alt: '過去の値動きを早送りで再生し、買い注文を入れる様子',
        caption: 'リプレイと注文（テスト用の合成データ）',
      },
      {
        kind: 'image',
        src: 'works/fxsim/replay.webp',
        alt: 'チャートと注文パネルのリプレイ画面',
        caption: 'リプレイ画面',
      },
    ],
    ai: {
      tools: ['Claude Code'],
      description: ['CLAUDE.md とレビュー用サブエージェントで運用しました。'],
    },
    quality: [
      'テスト 約900件（数えた概数）',
      '変異テスト（Stryker）',
      'アクセシビリティ検査（axe）',
    ],
  },
  {
    slug: 'dsstudy',
    title: 'DSStudy',
    subtitle: 'データサイエンスの数学を学ぶ PWA',
    tier: 'introOnly',
    thumb: 'works/dsstudy/thumb.webp',
    tagline:
      '実務の手法（A/Bテスト、回帰、主成分分析など）から逆引きで数学を学び、統計検定準1級の範囲に紐づけて進捗を見る学習アプリ。',
    summary: [
      '間隔反復、診断、レッスン、復習、オフライン対応を備えます。DB は SQLite WASM + OPFS を Worker に閉じ込め、正解と解説を Worker の外に出しません。',
      '60スキル・180問を作り、問題の「検証済み」は人の SSH 署名で機械判定します（ADR-0012）。',
    ],
    tech: [
      'TypeScript',
      'React',
      'SQLite WASM（OPFS）',
      'KaTeX',
      'Zod',
      'Vitest',
      'Playwright（Chromium・WebKit）',
      'Stryker',
    ],
    role: ['方向づけ', 'ADR 級の判断', '人のレビューが要る変更のマージ', '問題への署名'],
    media: [
      {
        kind: 'video',
        src: 'works/dsstudy/exercise.mp4',
        alt: '二項分布の演習でヒントを開き、答えを入れて正解する様子',
        caption: '演習',
      },
      {
        kind: 'image',
        src: 'works/dsstudy/home.webp',
        alt: '今日のセッションと次のレッスンを示すホーム',
        caption: 'ホーム',
      },
      {
        kind: 'image',
        src: 'works/dsstudy/lesson.webp',
        alt: '二項分布の解説ページ。数式付き',
        caption: '解説',
      },
      {
        kind: 'image',
        src: 'works/dsstudy/units.webp',
        alt: 'ユニットの一覧',
        caption: 'ユニット一覧',
      },
    ],
    ai: {
      tools: ['Claude Code'],
      description: [
        'Claude Code が要件定義から作問・実装・レビュー役の起動・Issue 起票まで行い、決められたラッパー経由でだけ自律マージしました。',
      ],
    },
    quality: [
      'Vitest 737件、Playwright 40件',
      '実装前に4つの視点で設計レビューを行い54件を指摘。仕様だけを見て書いたテストで曖昧さ27件を見つけ、設計に確定',
      '実装後のレビュー指摘は265件',
    ],
    sources: ['開発の振り返り記録'],
  },
  {
    slug: 'ore-gacha',
    title: '採掘ガチャ',
    subtitle: 'ore-gacha',
    tier: 'introOnly',
    thumb: 'works/ore-gacha/thumb.webp',
    tagline: '坑道を掘って鉱石を集め、鍛冶炉で装備を鍛えるドット絵の採掘ゲーム。',
    summary: [
      '画像・音声ファイルを使わず、ドット絵はプログラムで生成し、効果音は Web Audio で合成しました。ゲームロジックは React に依存しない reducer にまとめ、自動プレイでバランスを確かめています。',
    ],
    tech: ['TypeScript', 'React', 'Vite', 'Canvas', 'Web Audio', 'Vitest'],
    media: [
      {
        kind: 'video',
        src: 'works/ore-gacha/mining.mp4',
        alt: '地面を掘り進み、鉱石を拾う様子',
        caption: '採掘',
      },
      {
        kind: 'image',
        src: 'works/ore-gacha/surface.webp',
        alt: '地上の拠点と、掘り始めの画面',
        caption: '地上',
      },
      {
        kind: 'image',
        src: 'works/ore-gacha/underground.webp',
        alt: '地下を照らしながら掘り進んだ画面',
        caption: '地下',
      },
    ],
    ai: {
      tools: ['Claude Code'],
      description: ['Claude Code で初版を作りました。'],
    },
    quality: ['テスト 約90件'],
  },
  {
    slug: 'gemlith',
    title: 'Gemlith',
    tier: 'introOnly',
    tagline: '共通の基盤と独立した商品をつなぐ構成を試す、事業構想の開発骨格。',
    summary: [
      '共通 Platform と商品の接続と、ブラウザで完結する無料ツールをローカルで実装・検証しました。課金と公開は未実装です。',
    ],
    tech: ['TypeScript（pnpm モノレポ）', 'PHP 8.5', 'Docker Compose', 'Vitest', 'Playwright'],
    ai: {
      tools: ['ChatGPT', 'Codex'],
      description: [
        '方針は ChatGPT との対話で整理し、それを Codex 向けの引き継ぎ資料にまとめて実装させました。',
        '独立レビューは、別コンテキストのサブエージェントに読み取り専用で依頼しています。',
      ],
    },
  },
]
