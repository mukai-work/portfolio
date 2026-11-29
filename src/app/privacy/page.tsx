import type { Metadata } from "next";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { PageIntro } from "@/components/site/PageIntro";

export const metadata: Metadata = {
  title: "プライバシーポリシー",
  description: "ムカイクリエイトスタジオ（mukai.works）と、運営する道具での情報の扱いについて。",
};

const h2 = "mt-10 text-[1.1rem] font-bold text-ink";
const p = "mt-3 text-[0.95rem] leading-[1.9] text-ink-2";

export default function PrivacyPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <PageIntro label="ムカイクリエイトスタジオ" title="プライバシーポリシー">
          このサイト（mukai.works）と、ムカイクリエイトスタジオが運営する道具で、情報をどう扱うかをまとめています。
        </PageIntro>
        <div className="mx-auto max-w-[760px] px-5 pb-16 md:px-8">
          <h2 className={h2}>1. このサイトで受け取る情報</h2>
          <p className={p}>
            お問い合わせのメールでいただいたお名前・連絡先・ご相談の内容は、返信とご相談への対応にだけ使います。本人の同意なく第三者に渡すことはありません（法令にもとづく場合を除きます）。
          </p>

          <h2 className={h2}>2. Google API で受け取る情報（YouTube の分析）</h2>
          <p className={p}>
            運営者は、自分が管理する YouTube チャンネル「ホロ小話まとめ」の再生数などを集計するため、Google の YouTube Analytics API と YouTube Data API を使う道具（holo-kobanashi-analytics）を自分用に動かしています。
          </p>
          <p className={p}>
            この道具が読むのは、許可を出したチャンネル自身の統計（再生数・視聴時間・登録者数の増減など）だけで、読み取り専用です。動画の投稿・削除や設定の変更は行いません。取得したデータは運営者の手元のコンピューターにだけ保存し、投稿内容の改善のための分析にだけ使います。第三者への提供・販売・広告への利用はしません。
          </p>
          <p className={p}>
            Google API から受け取った情報の利用と他のアプリへの転送は、
            <a className="underline hover:text-green" href="https://developers.google.com/terms/api-services-user-data-policy">
              Google API Services User Data Policy
            </a>
            （Limited Use の要件を含む）に従います。許可は
            <a className="underline hover:text-green" href="https://myaccount.google.com/permissions">
              Google アカウントの「サードパーティのアクセス」
            </a>
            からいつでも取り消せます。取り消した場合、保存済みのデータもご依頼に応じて削除します。
          </p>

          <h2 className={h2}>3. お問い合わせ</h2>
          <p className={p}>この方針についてのお問い合わせは info@mukai.works までお願いします。</p>

          <p className="mt-10 text-[0.85rem] text-ink-3">制定日：2026年11月30日</p>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
