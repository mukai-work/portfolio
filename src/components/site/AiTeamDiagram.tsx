/**
 * 「作り方」の体制図。ご相談 → 私 → 司令塔のAI → 作る係 → 点検（3系統）→ 私が最終確認 → 納品。
 * 色は深緑（私）と墨色だけ。スマホでは縦に積む
 */

function Arrow() {
  return (
    <span className="flex items-center justify-center py-1.5" aria-hidden="true">
      <svg viewBox="0 0 16 16" className="h-4 w-4 text-ink-3">
        <path d="M8 3v9M4.5 8.5 8 12l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

function Node({ title, body, me = false }: { title: string; body: string; me?: boolean }) {
  return (
    <div className={`rounded-[6px] border px-4 py-3 ${me ? "border-green bg-green-soft" : "border-line bg-paper"}`}>
      <p className={`text-[0.95rem] font-bold ${me ? "text-green" : "text-ink"}`}>{title}</p>
      <p className="mt-1 text-[0.82rem] leading-relaxed text-ink-2">{body}</p>
    </div>
  );
}

const makers = ["設計・実装", "調査", "資料・手順書"];

const checks = [
  { title: "別のAIによる点検", body: "作ったAIとは別の会社のAIが読み、抜け・誤り・事実と違う記述を指摘します。" },
  { title: "セキュリティチーム", body: "攻撃役のAIが攻め筋を探し、守備役のAIが対策の有無を証拠つきで判定します。" },
  { title: "機械のチェック", body: "テスト、表示崩れ、誤字、数字の食い違いを機械的に確かめます。" },
];

export function AiTeamDiagram() {
  return (
    <figure className="mx-auto max-w-[760px]">
      <Node me title="私（窓口・最終責任）" body="ご相談を伺い、何を作るかを決めます。お客様とのやり取りはすべて私が行います。" />
      <Arrow />
      <Node title="司令塔のAI" body="仕事を小さく分け、向いている係に振ります。" />
      <Arrow />
      <div className="rounded-[6px] border border-dashed border-line-strong p-3">
        <p className="mb-2 text-[0.78rem] font-bold text-ink-3">作る係（AI）</p>
        <ul className="grid gap-2 sm:grid-cols-3">
          {makers.map((m) => (
            <li key={m} className="rounded-[4px] border border-line bg-paper px-3 py-2 text-center text-[0.85rem] text-ink">
              {m}
            </li>
          ))}
        </ul>
      </div>
      <Arrow />
      <div className="rounded-[6px] border border-dashed border-line-strong p-3">
        <p className="mb-2 text-[0.78rem] font-bold text-ink-3">点検（AI同士で見張り合う）</p>
        <ul className="grid gap-2 md:grid-cols-3">
          {checks.map((c) => (
            <li key={c.title} className="rounded-[4px] border border-line bg-paper px-3 py-2.5">
              <p className="text-[0.88rem] font-bold text-ink">{c.title}</p>
              <p className="mt-1 text-[0.8rem] leading-relaxed text-ink-2">{c.body}</p>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-[0.78rem] text-ink-3">指摘があれば作る係に戻して直し、もう一度点検します。</p>
      </div>
      <Arrow />
      <Node me title="私が最終確認" body="変更の中身を自分で読み、動かして確かめます。AIの「問題なし」をそのまま信じることはしません。" />
      <Arrow />
      <div className="rounded-[6px] bg-green px-4 py-3 text-center text-[0.95rem] font-bold text-white">納品</div>
      <figcaption className="mt-4 text-[0.85rem] leading-relaxed text-ink-2">
        AIはもっともらしい誤り（ハルシネーション）を書くことがあります。1つのAIの思い込みを別のAIが見つけられるよう、作る係と点検する係には別々のAIを使い、できる限り誤りが残らないようにしています。
      </figcaption>
    </figure>
  );
}
