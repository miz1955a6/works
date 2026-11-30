import type { Diagram } from '../lib/diagram'

/**
 * 作品ごとの設計図。各リポジトリの README・設計書・ディレクトリ構成から起こしたもの。
 * 構成図（layers）は上が利用者側、下がデータ側。画面の流れ（flow）は左から右へ。
 */
export const diagramsBySlug: Readonly<Record<string, readonly Diagram[]>> = {
  punchlog: [
    {
      kind: 'layers',
      title: '構成図',
      caption: '業務の判断はサービス層に集め、打刻を唯一の正とする',
      lanes: [
        {
          title: '画面',
          nodes: [
            { label: 'React ページ', note: 'Inertia で Laravel とつなぐ' },
            { label: 'スマホ表示', note: '打刻・勤怠・修正申請' },
          ],
        },
        {
          title: '受付',
          nodes: [
            { label: 'Controller', note: 'リクエストの検証' },
            { label: 'Policy', note: '本人・承認者・管理者の権限' },
          ],
        },
        {
          title: '業務',
          nodes: [
            { label: '打刻' },
            { label: '修正申請' },
            { label: '月次締め' },
            { label: 'アラート・アサイン' },
          ],
        },
        {
          title: '計算',
          nodes: [{ label: '勤怠の集計', note: '打刻から労働時間・残業を毎回計算' }],
        },
        {
          title: 'データ',
          nodes: [{ label: 'PostgreSQL', note: '打刻・申請・締め・監査ログ' }],
        },
      ],
    },
    {
      kind: 'flow',
      title: '業務の流れ',
      caption: '締めた月は変えられない',
      lanes: [
        {
          title: '社員',
          nodes: [{ label: '打刻' }, { label: '修正申請', note: '打ち忘れ・誤り' }],
        },
        {
          title: '承認者',
          nodes: [{ label: '承認', note: '同時更新は楽観ロックで検出' }, { label: '月次集計' }],
        },
        {
          title: '管理者',
          nodes: [
            { label: '月の締め', note: '二重実行を DB のロックで防ぐ' },
            { label: 'CSV 出力', note: '給与・勤務表' },
          ],
        },
      ],
    },
  ],

  untrodden: [
    {
      kind: 'layers',
      title: '構成図',
      caption: '依存は上から下の一方向だけ（ESLint で強制）',
      lanes: [
        { title: 'ui', nodes: [{ label: '画面と地図', note: 'MapLibre。保存データは読むだけ' }] },
        { title: 'app', nodes: [{ label: '記録の状態と手順', note: '保存は engine に頼む' }] },
        {
          title: 'infra / worker',
          nodes: [
            { label: '道路データの取得', note: 'Overpass API' },
            { label: '位置の入力・GPX' },
            { label: 'engine（Web Worker）', note: '書き込みはここだけ' },
          ],
        },
        {
          title: 'core',
          nodes: [
            { label: '塗り判定' },
            { label: '踏破率・マスの集計' },
            { label: '未踏の道への経路' },
          ],
        },
        { title: '端末内', nodes: [{ label: 'IndexedDB', note: '記録は端末の外に出ない' }] },
      ],
    },
    {
      kind: 'flow',
      title: '画面の流れ',
      lanes: [
        {
          title: '散歩',
          nodes: [
            { label: '初回設定', note: '自宅と近所の範囲、道路データ' },
            { label: '記録中', note: '通った道をその場で塗る' },
            { label: '結果', note: '踏破率の伸び・マスの制覇' },
            { label: '地図で振り返る', note: '未踏の道へ案内' },
          ],
        },
      ],
    },
  ],

  'picture-editor': [
    {
      kind: 'layers',
      title: '構成図',
      caption: '編集は元画像を変えず、操作の記録として持つ',
      lanes: [
        { title: '画面', nodes: [{ label: 'エディタ UI', note: 'React・Konva' }] },
        {
          title: '編集',
          nodes: [
            { label: '編集コマンド' },
            { label: '編集ドキュメント', note: '加工の順序を固定' },
            { label: 'Undo 履歴' },
          ],
        },
        {
          title: '描画・出力',
          nodes: [{ label: 'プレビュー' }, { label: '原寸の書き出し', note: '画像処理は Worker' }],
        },
        {
          title: '保存',
          nodes: [
            { label: 'IndexedDB', note: '作業の自動保存' },
            { label: 'プロジェクトファイル', note: 'ZIP に元画像ごと' },
          ],
        },
      ],
    },
    {
      kind: 'flow',
      title: '画面の流れ',
      lanes: [
        {
          title: '編集',
          nodes: [
            { label: '画像を選ぶ' },
            { label: '切り抜き・色調整' },
            { label: '文字・図形・部分隠し' },
            { label: '形式を選んで保存' },
          ],
        },
      ],
    },
  ],

  'code-analyser': [
    {
      kind: 'layers',
      title: '構成図',
      caption: '対象のコードは実行せず、読むだけ',
      lanes: [
        {
          title: '入力',
          nodes: [{ label: '対象のアプリ', note: 'Laravel + Inertia + React のソース' }],
        },
        {
          title: '解析',
          nodes: [
            { label: 'バージョン検出', note: '依存ファイルだけを読む' },
            { label: 'PHP の抽出' },
            { label: 'TS / JS の抽出' },
            { label: 'Laravel・Inertia の対応付け', note: 'ルート・props・Policy・テスト' },
          ],
        },
        {
          title: '保存',
          nodes: [{ label: 'SQLite スナップショット', note: '関係のグラフと手動の記録' }],
        },
        {
          title: '読解',
          nodes: [
            { label: 'カタログ・関係図' },
            { label: '根拠のコード・逆引き' },
            { label: '読解ガイド', note: '段階ヒントと振り返り' },
          ],
        },
      ],
    },
    {
      kind: 'flow',
      title: '画面の流れ',
      lanes: [
        {
          title: '読む',
          nodes: [
            { label: '画面・機能を選ぶ' },
            { label: '関係図でたどる' },
            { label: '根拠のコードを見る' },
            { label: '分類とメモを残す' },
          ],
        },
        {
          title: '学ぶ',
          nodes: [
            { label: '読解ガイドの問い' },
            { label: 'ヒントを段階的に開く' },
            { label: '根拠付きで振り返る' },
          ],
        },
      ],
    },
  ],

  'natsu-yoi': [
    {
      kind: 'layers',
      title: '構成図',
      lanes: [
        {
          title: '画面',
          nodes: [
            { label: '場面の切り替え' },
            { label: '各セクション', note: 'React コンポーネント' },
          ],
        },
        {
          title: '描画',
          nodes: [
            { label: '花火エンジン', note: 'Canvas 2D' },
            { label: '粒子・軌跡' },
            { label: '風景・場面ごとの絵' },
          ],
        },
      ],
    },
  ],

  'kotodama-tower': [
    {
      kind: 'layers',
      title: '構成図',
      caption: 'ゲームの規則は DOM を知らない',
      lanes: [
        { title: '画面', nodes: [{ label: 'ui', note: 'DOM の更新・入力' }] },
        { title: '進行', nodes: [{ label: 'game', note: '階・戦闘・報酬' }] },
        {
          title: '規則',
          nodes: [
            { label: 'engine', note: 'ローマ字入力の判定・ダメージ' },
            { label: 'data', note: '単語・敵・アイテム' },
          ],
        },
      ],
    },
  ],

  'book-management-system': [
    {
      kind: 'layers',
      title: '構成図',
      lanes: [
        {
          title: '画面',
          nodes: [
            { label: '管理者', note: '利用者・蔵書・貸出返却' },
            { label: '利用者', note: '蔵書検索・自分の貸出' },
          ],
        },
        { title: '受付', nodes: [{ label: 'Controller・Policy', note: 'Inertia + React' }] },
        {
          title: '業務',
          nodes: [
            { label: '貸出', note: '1人5冊・14日・延長なし' },
            { label: '蔵書・書誌', note: 'ISBN 取得・CSV 一括登録' },
            { label: '復旧', note: '訂正は取消で記録し、消さない' },
          ],
        },
        { title: 'データ', nodes: [{ label: 'PostgreSQL' }] },
      ],
    },
  ],

  'ts-lecture': [
    {
      kind: 'layers',
      title: '教材の構成',
      lanes: [
        {
          title: '教材',
          nodes: [
            { label: '基礎編' },
            { label: '本編' },
            { label: '実践編' },
            { label: 'React 編' },
          ],
        },
        {
          title: '確かめる',
          nodes: [
            { label: '演習', note: 'node --test で採点' },
            { label: '型チェック' },
            { label: '本文の照合', note: '作成者が実行結果と突き合わせる' },
          ],
        },
        { title: '配る', nodes: [{ label: 'HTML サイト', note: 'Markdown から生成' }] },
      ],
    },
    {
      kind: 'flow',
      title: '学びの流れ',
      caption: '講師なしで、教材だけで答え合わせまで進める',
      lanes: [
        {
          title: '進む順',
          nodes: [
            { label: 'どこから始めるか', note: 'README の確認 5 問' },
            { label: '基礎編', note: '任意。JS で基礎を確かめ直す' },
            { label: '本編', note: 'TypeScript の要点' },
            { label: '実践編・React 編', note: '任意。アプリのコードを読む' },
          ],
        },
        {
          title: '各章の中',
          nodes: [
            { label: '説明と動く例' },
            { label: '結果を予測する' },
            { label: '実行して確かめる' },
            { label: '演習を書く', note: 'テストと型チェックで答え合わせ' },
          ],
        },
      ],
    },
  ],

  'laravel-handson': [
    {
      kind: 'flow',
      title: '連載の流れ',
      caption: '1つのタスク管理アプリを全編で育てる',
      lanes: [
        {
          title: '受講者',
          nodes: [
            { label: '基礎編', note: 'Docker から CRUD・認証まで' },
            { label: '発展編', note: 'テストを安全網に改善' },
            { label: '実務力編', note: '負荷・セキュリティ' },
            { label: 'フロントエンド編', note: 'React + Inertia へ' },
          ],
        },
      ],
    },
  ],

  fxsim: [
    {
      kind: 'layers',
      title: '構成図',
      caption: '未来のデータを画面に渡さない',
      lanes: [
        { title: 'app', nodes: [{ label: '画面', note: 'チャート・注文・統計' }] },
        {
          title: 'worker',
          nodes: [
            { label: '再生ループ' },
            { label: 'データの読み込み' },
            { label: 'IndexedDB', note: '操作の記録' },
          ],
        },
        {
          title: 'engine',
          nodes: [{ label: '約定・損益・バー合成', note: '時計を持たない純粋な関数' }],
        },
      ],
    },
  ],
}
