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
  // SDSしらべ: PDFを外に送らないことを、ブラウザの制限（CSP）でも守る。connect-src 'self' で送信先を自サイトだけに限る
  async headers() {
    const csp =
      "default-src 'self'; script-src 'self' 'wasm-unsafe-eval'; worker-src 'self' blob:; connect-src 'self'; " +
      "img-src 'self' data: blob:; font-src 'self' data: blob:; style-src 'self' 'unsafe-inline'; " +
      "object-src 'none'; base-uri 'self'; form-action 'none'; frame-ancestors 'none'";
    const h = [
      { key: "Content-Security-Policy", value: csp },
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
    ];
    return [
      { source: "/sds-shirabe", headers: h },
      { source: "/sds-shirabe/:path*", headers: h },
    ];
  },
};

export default nextConfig;
