import type { FlowStep } from "@/components/site/FlowDiagram";

/** 自分で作って公開している製品（ムカイクリエイトスタジオ）。実測の数字だけを書く */
export type Product = {
  slug: string;
  name: string;
  reading: string;
  tagline: string;
  summary: string;
  points: string[];
  stack: string;
  demoUrl: string;
  /** 公開リポジトリが無い製品は省く（ボタンを出さない） */
  codeUrl?: string;
  /** 別のドメインで公開している製品（新しいタブで開く） */
  external?: boolean;
  /** デモのボタンの文言（既定は「デモを見る」） */
  demoLabel?: string;
  status: string;
  /** public/products/ のスクリーンショット（scripts/shoot_products.py で撮る） */
  shots: { src: string; alt: string; caption: string }[];
  /** 仕組みの図の手順。実際の処理と一致させる */
  flow: FlowStep[];
  flowCaption: string;
};

export const products: Product[] = [
  {
    slug: "hakaru",
    name: "ハカル",
    reading: "HAKARU",
    tagline: "AI機能を入れる前に、正答率とコストを数字で出す",
    summary:
      "同じ質問集を、モデル・プロンプト・文書の渡し方を変えた構成で答えさせ、正答率・文書に無いことを言い切る割合・1問あたりの費用・応答時間を並べます。架空の社内ヘルプAIで30問×3構成を実際に測った結果を公開しています。",
    points: [
      "架空の社内FAQ 30問で、文書を渡さないローカルLLM（Qwen3.6）は正答率13.3%、渡すと96.7%（2026-11-26 実測・人が判定を確認した後の値）",
      "採点はキーワード照合とAI審判の二重。今回は審判が2問を誤判定し、人が直した理由を結果に残している",
      "改修前後を比べて、悪くなった問題を一覧にする（CIで回せる）",
      "データを社外に出さない構成（ローカルLLM）でも実施できる",
    ],
    stack: "C#（.NET 10）・Vue 3・TypeScript・LM Studio",
    demoUrl: "/hakaru",
    codeUrl: "https://github.com/mukai-work/hakaru",
    status: "公開中",
    shots: [
      {
        src: "/products/hakaru-overview.png",
        alt: "ハカルの画面: 3つの構成ごとの30問の判定内訳（積み上げ棒）と比較表",
        caption: "構成ごとの判定の内訳。文書を渡さないと赤（間違い・でっちあげ）が増える",
      },
      {
        src: "/products/hakaru-diff.png",
        alt: "ハカルの画面: 構成を変えたときに判定が変わった問題を1問ずつ見比べる",
        caption: "構成を変えて判定が変わった問題を、回答と採点の理由つきで1問ずつ見比べる",
      },
    ],
    flow: [
      { title: "質問集を用意する", body: "質問・期待する答え・キーワードを1行1問で書く。答えの無い質問も混ぜる", chips: ["JSONL"] },
      { title: "構成を変えて答えさせる", body: "モデル・プロンプト・文書の渡し方を変えて、同じ質問に答えさせる", chips: ["ローカルLLM", "Claude", "文書あり／なし"] },
      { title: "二重に採点する", body: "キーワード照合とAI審判で採点し、食い違った問題に印を付ける", key: true },
      { title: "人が確かめる", body: "AI審判の誤りを人が直し、元の判定と理由を記録に残す", key: true },
      { title: "比べて見る", body: "正答率・でっちあげ率・費用・応答時間と、悪くなった問題の一覧", chips: ["改修のたびに再実行"] },
    ],
    flowCaption: "画面からAIは呼ばない。測った結果のJSONを表示するだけなので、データを外に出さない構成（ローカルLLM）でも同じ流れで測れる。",
  },
  {
    slug: "helpia",
    name: "ヘルピア",
    reading: "HELPIA",
    tagline: "AIが書いたコードが、チームの負担になっていないかを数字で見る",
    summary:
      "Gitの履歴から、AIが関わったコミット（Co-Authored-By などの印）を見分け、人のコミットと並べて「テストも一緒に変えているか」「7日以内に直し直していないか」「1回の変更が大きすぎないか」を数えます。リポジトリがAIに任せられる状態か（指示書・テスト・CIなど）も点検します。",
    points: [
      "判定にAIを使わず、決まった規則で数える（誰が回しても同じ数字・コードを外に送らない）",
      "作者のサイト mukai.works では、40コミット中36件にAIの印があり、テストを一緒に変えたコミットは0件だった（2026-11-27 点検）",
      "印を付けない運用のコミットは見分けられないので、AIの割合は下限値として表示する",
      "点数は付けず、足すとよいもの（AGENTS.md・CI・テストなど）を項目ごとに示す",
    ],
    stack: "C#（.NET 10）・Vue 3・TypeScript・Git",
    demoUrl: "/helpia",
    codeUrl: "https://github.com/mukai-work/helpia",
    status: "公開中",
    shots: [
      {
        src: "/products/helpia-overview.png",
        alt: "ヘルピアの画面: AIが関わったコミットの割合と点検したリポジトリの切り替え",
        caption: "AIが関わったコミットの割合。印を付けない運用の分は数えられないので下限値として出す",
      },
      {
        src: "/products/helpia-bars.png",
        alt: "ヘルピアの画面: AIのコミットと人のコミットのテスト同伴率・手戻り率・変更行数を並べた棒グラフ",
        caption: "AIのコミットと人のコミットを、テスト同伴率・手戻り率・変更の大きさで並べる",
      },
    ],
    flow: [
      { title: "Gitの履歴を読む", body: "手元のリポジトリの履歴を読む。コードは外に送らない", chips: ["git log"] },
      { title: "AIの印で分ける", body: "Co-Authored-By などの印で、AIが関わったコミットと人のコミットに分ける", key: true, chips: ["Claude", "Copilot", "Cursor", "Codex"] },
      { title: "3つの指標を数える", body: "テストも一緒に変えたか・7日以内の手戻り・1回の変更の大きさ", key: true },
      { title: "任せられる状態か点検", body: "AIへの指示書・テスト・CI・秘密情報など8項目", chips: ["点数は付けない"] },
      { title: "改善案を出す", body: "足すとよいもの（AGENTS.md・CI・テストなど）を項目ごとに示す" },
    ],
    flowCaption: "判定にAIは使わず、決まった規則で数える。誰が回しても同じ数字になる。",
  },
  {
    slug: "sds-shirabe",
    name: "SDSしらべ",
    reading: "SDS SHIRABE",
    tagline: "SDSの成分を、厚生労働省の一覧と照合する",
    summary:
      "塗料・溶剤・洗浄剤などの安全データシート（SDS）のPDFを入れると、成分のCAS番号と含有率を読み取り、リスクアセスメント対象物・皮膚等障害化学物質・濃度基準値・がん原性物質・有機則などの厚生労働省の一覧と照合します。2026年4月にラベル・SDSの対象物質が約800物質増えたことを受けて、小さな工場向けに作りました。法令の判断を代わりに行うものではなく、照合を手伝う無料の道具です。",
    points: [
      "厚生労働省の一覧を加工した2,697物質（CAS番号単位）と照合。メーカーが公開している実際のSDS 3件で、成分を4件・22件・10件読み取れることを確かめた（2026-12-08）",
      "判定にAIを使わず、CAS番号の完全一致と裾切値との比較だけで決める。含有率が読めないときは「対象外」とせず「確認」と出す",
      "公開前に別のAI（Codex）に反対の立場で調べさせ、「本当は対象なのに対象外と出る」例を7件見つけて直した。直した例は自動テストに残している（テスト39件）",
      "PDFはブラウザの中だけで読み、外部に送らない（公開しているページで、通信先が自分のサイトだけであることを確認）",
    ],
    stack: "TypeScript・Vue 3・pdf.js・Python（厚生労働省の一覧の取り込み）",
    demoUrl: "https://sds-shirabe.pages.dev/",
    external: true,
    demoLabel: "使ってみる（無料）",
    status: "公開中",
    shots: [
      {
        src: "/products/sds-shirabe-result.png",
        alt: "SDSしらべの画面: 架空のラッカーうすめ液のSDSから読み取った成分ごとに、リスクアセスメント対象物・皮膚等障害化学物質・有機溶剤の当てはまりを表示",
        caption: "成分ごとの照合結果（サンプルの架空の製品）。裾切値と比べて「対象」「含有率を確認」「裾切値未満」を出す",
      },
      {
        src: "/products/sds-shirabe-todos.png",
        alt: "SDSしらべの画面: 読み取った製品から、化学物質管理者の選任やリスクアセスメントなど職場でやることを根拠の条文つきで並べる",
        caption: "読み取った製品から、職場でやることを根拠の条文つきでまとめる",
      },
    ],
    flow: [
      { title: "SDSのPDFを入れる", body: "ブラウザの中だけで文字を取り出す。ファイルは外に送らない", chips: ["pdf.js"] },
      { title: "成分を読み取る", body: "3項の表から、CAS番号と含有率を成分ごとに組にして読む", key: true },
      { title: "一覧と照合する", body: "厚生労働省の一覧とCAS番号の完全一致で照合し、裾切値と比べる", key: true, chips: ["AIは使わない"] },
      { title: "迷ったら「確認」", body: "含有率が読めない・範囲が裾切値をまたぐ・古い版のSDSは、対象外と言わずに知らせる" },
      { title: "職場でやることにまとめる", body: "化学物質の一覧（CSV）・職場でやること・作業場に貼る掲示物", chips: ["根拠の条文つき"] },
    ],
    flowCaption: "最終の判断は化学物質管理者がSDSの原文と法令で行う前提。根拠にした条文と、できないことは画面に書いている。",
  },
];
