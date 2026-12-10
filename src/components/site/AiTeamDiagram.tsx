import type { LucideIcon } from "lucide-react";
import {
  UserRound,
  Compass,
  Code2,
  Search,
  PenLine,
  Eye,
  ShieldCheck,
  ListChecks,
  BadgeCheck,
  PackageCheck,
} from "lucide-react";

/**
 * 「作り方」の体制図。AIを「社員」に見立てた組織図で、ITに詳しくない方にも流れが伝わるようにする。
 * Anthropic などのロゴは商標のため使わず、役割のアイコンで表す。色は深緑（私）と墨色だけ
 */

function Down() {
  return (
    <span className="flex justify-center py-2" aria-hidden="true">
      <svg viewBox="0 0 16 24" className="h-6 w-4 text-line-strong">
        <path d="M8 2v18M3.5 15.5 8 20l4.5-4.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

function Icon({ icon: I, me = false }: { icon: LucideIcon; me?: boolean }) {
  return (
    <span
      className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${me ? "bg-green text-white" : "bg-green-soft text-green"}`}
      aria-hidden="true"
    >
      <I className="h-5 w-5" strokeWidth={1.8} />
    </span>
  );
}

function Person({ icon, name, say, me = false }: { icon: LucideIcon; name: string; say: string; me?: boolean }) {
  return (
    <div className={`flex items-start gap-3 rounded-[8px] border p-4 ${me ? "border-green bg-green-soft" : "border-line bg-paper"}`}>
      <Icon icon={icon} me={me} />
      <div>
        <p className={`text-[0.98rem] font-bold ${me ? "text-green" : "text-ink"}`}>{name}</p>
        <p className="mt-0.5 text-[0.85rem] leading-relaxed text-ink-2">{say}</p>
      </div>
    </div>
  );
}

function Team({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="rounded-[10px] border border-dashed border-line-strong p-3 md:p-4">
      <p className="mb-3 text-[0.8rem] font-bold tracking-[0.04em] text-ink-3">{label}</p>
      {children}
    </div>
  );
}

function Staff({ icon, name, say }: { icon: LucideIcon; name: string; say: string }) {
  return (
    <li className="flex flex-col items-center rounded-[8px] border border-line bg-paper px-3 py-4 text-center">
      <Icon icon={icon} />
      <p className="mt-2 text-[0.92rem] font-bold text-ink">{name}</p>
      <p className="mt-1 text-[0.8rem] leading-relaxed text-ink-2">{say}</p>
    </li>
  );
}

export function AiTeamDiagram() {
  return (
    <figure className="mx-auto max-w-[780px]">
      <Person me icon={UserRound} name="私（ご相談の窓口・責任者）" say="お話を伺い、何を作るか決めます。お客様とのやり取りは、すべて私が行います。" />
      <Down />
      <Person icon={Compass} name="AIのリーダー" say="私の指示を受けて、仕事を小さく分け、得意なAIに割り振ります。" />
      <Down />
      <Team label="作るAIたち">
        <ul className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          <Staff icon={Code2} name="作る" say="設計どおりに、仕組みを組み立てます" />
          <Staff icon={Search} name="調べる" say="資料や仕様を読んで、確かめます" />
          <Staff icon={PenLine} name="書く" say="手順書や説明資料を書きます" />
        </ul>
      </Team>
      <Down />
      <Team label="チェックするAIたち（お互いを見張ります）">
        <ul className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          <Staff icon={Eye} name="別のAIが点検" say="作ったAIとは別の会社のAIが読み、間違いを探します" />
          <Staff icon={ShieldCheck} name="セキュリティ班" say="攻める役と守る役に分かれ、弱いところがないか調べます" />
          <Staff icon={ListChecks} name="機械のチェック" say="テストや誤字、数字のずれを自動で確かめます" />
        </ul>
        <p className="mt-3 text-center text-[0.8rem] text-ink-3">間違いが見つかったら作り直し、もう一度チェックします</p>
      </Team>
      <Down />
      <Person me icon={BadgeCheck} name="私が最後に確認" say="中身を自分の目で読み、実際に動かして確かめます。AIの「大丈夫です」をそのまま信じません。" />
      <Down />
      <div className="flex items-center justify-center gap-2 rounded-[8px] bg-green px-4 py-3.5 text-[1rem] font-bold text-white">
        <PackageCheck className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
        お客様へ納品
      </div>
      <figcaption className="mt-5 rounded-[8px] bg-surface p-4 text-[0.86rem] leading-relaxed text-ink-2">
        <span className="font-bold text-ink">なぜAIを何人も使うのか：</span>
        AIは、もっともらしい間違い（ハルシネーション）を書くことがあります。人の仕事でもダブルチェックをするように、作るAIとチェックするAIを別々にして、1つのAIの思い込みを別のAIが見つけられるようにしています。使っているのは Claude をはじめとする複数の会社のAIです。
      </figcaption>
    </figure>
  );
}
