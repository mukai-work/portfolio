import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  turbopack: {
    root: path.resolve(__dirname),
  },
  // 自作製品の静的ページ（public/<製品>/index.html）を /<製品> で開けるようにする。
  // Next は末尾の / を外すので、/hakaru/ ではなく /hakaru に振り分ける（部品は /hakaru/... の絶対パスで読む）
  async rewrites() {
    return [
      { source: "/hakaru", destination: "/hakaru/index.html" },
      { source: "/helpia", destination: "/helpia/index.html" },
      { source: "/sds-shirabe", destination: "/sds-shirabe/index.html" },
    ];
  },
  // 安全設定（CSP）。サイト全体に掛け、製品の静的ページ（ハカル・ヘルピア・SDSしらべ）はより厳しい設定で上書きする。
  // 同じ名前のヘッダーが複数の規則に当たると、後ろの規則が勝つ
  async headers() {
    // 開発サーバーは eval と HMR の通信を使うので、本番だけに掛ける
    if (process.env.NODE_ENV !== "production") return [];
    const common = [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
    ];
    // Next のページ: 画面の組み立てに埋め込みスクリプトを使うので script-src に 'unsafe-inline' が要る。
    // 外の読み込みは無し（フォントは next/font で自サイト配信、画像は /_next/image 経由）。
    // 問い合わせフォームの送信先（NEXT_PUBLIC_CONTACT_ENDPOINT）を設定したら、その送信先を connect-src に足すこと
    const siteCsp =
      "default-src 'self'; script-src 'self' 'unsafe-inline'; connect-src 'self'; " +
      "img-src 'self' data: blob:; font-src 'self' data:; style-src 'self' 'unsafe-inline'; " +
      "object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; upgrade-insecure-requests";
    // 製品の静的ページ: 埋め込みスクリプトなし・送信先は自サイトだけ。SDSしらべは PDF を外に送らないことをこれで守る
    const productCsp =
      "default-src 'self'; script-src 'self' 'wasm-unsafe-eval'; worker-src 'self' blob:; connect-src 'self'; " +
      "img-src 'self' data: blob:; font-src 'self' data: blob:; style-src 'self' 'unsafe-inline'; " +
      "object-src 'none'; base-uri 'self'; form-action 'none'; frame-ancestors 'none'";
    const site = [{ key: "Content-Security-Policy", value: siteCsp }, ...common];
    const product = [{ key: "Content-Security-Policy", value: productCsp }, ...common];
    const products = ["hakaru", "helpia", "sds-shirabe"].flatMap((p) => [
      { source: `/${p}`, headers: product },
      { source: `/${p}/:path*`, headers: product },
    ]);
    return [{ source: "/:path*", headers: site }, ...products];
  },
};

export default nextConfig;
