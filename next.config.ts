import type { NextConfig } from "next";

// GÜVENLİK: 'unsafe-eval' hiçbir sayfada açık değil. Eskiden 3 statik sayfa
// (/, /about, /experiences) JSX'i tarayıcıda Babel ile derlediği için buna
// muhtaçtı; artık scripts/build-static-pages.mjs önceden derliyor.
//
// 'unsafe-inline' script-src'de site genelinde kalıyor — Next.js App
// Router'ın kendi hydration/streaming script'leri nonce olmadan buna
// ihtiyaç duyuyor; bunu kaldırmak nonce altyapısı kurulmadan tüm siteyi
// (admin paneli dahil) bozar. style-src'deki 'unsafe-inline' de aynı
// nedenle kalıyor — kod tabanı her yerde React inline style={{}} kullanıyor.
const STRICT_CSP =
  "default-src 'self'; " +
  "script-src 'self' 'unsafe-inline' blob:; " +
  "style-src 'self' 'unsafe-inline'; " +
  "font-src 'self' data:; " +
  "img-src 'self' data: blob: https:; " +
  "connect-src 'self' https:; " +
  "worker-src 'self' blob:; " +
  "frame-ancestors 'none';";

const securityHeaders = [
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "Content-Security-Policy", value: STRICT_CSP },
];

// 3 statik sayfa (/, /about, /experiences) için başlık seti.
// DİKKAT: bu sayfalar public/static-pages/... altına rewrite edildiği için
// yukarıdaki "/:path*" girdisi bunlara UYGULANMIYOR (canlıda doğrulandı:
// HSTS başlığı bu 3 sayfada eksikti, diğerlerinde vardı). Bu yüzden genel
// güvenlik başlıklarını burada tekrar ediyoruz.
const staticPageHeaders = [
  ...securityHeaders,
  // Bu sayfalar deploy sonrası CDN'de eski halleriyle takılı kalabiliyordu —
  // "must-revalidate" her istekte orijinle doğrulama yapılmasını zorunlu kılar.
  { key: "Cache-Control", value: "public, max-age=0, must-revalidate" },
];

const SITE_URL = "https://visitvam.com";
const STATIC_PAGES = ["/", "/about", "/experiences"] as const;
// TR öneksizdir (bkz. src/middleware.ts) — bu yüzden listede yok.
const LANG_PREFIXES = ["de", "en", "ku", "ckb"] as const;

// Statik sayfaların TÜM dil varyantları, her biri kendi canonical'ıyla.
//
// NEDEN: next.config headers()/rewrites() isteğin GELDİĞİ yolu görür,
// middleware'in rewrite ettiği hâlini değil. Yani "/" kuralı "/de"ye
// uygulanmıyordu; statik sayfaların must-revalidate'i bu varyantlara hiç
// ulaşmıyordu (canlıda ölçüldü).
//
// Canonical da buradan veriliyor: üç statik dosya beş dile birden hizmet
// ettiği için HTML içine gömülü tek bir canonical zorunlu olarak yanlıştı
// (/de/about, "ben /about'un kopyasıyım" diyordu ve Almanca vitrin sayfası
// indekslenemiyordu). HTTP Link başlığı URL başına doğru değeri verir.
function staticPageVariants(): { source: string; canonical: string }[] {
  const out: { source: string; canonical: string }[] = [];
  for (const page of STATIC_PAGES) {
    out.push({ source: page, canonical: `${SITE_URL}${page === "/" ? "/" : page}` });
    for (const lang of LANG_PREFIXES) {
      const source = page === "/" ? `/${lang}` : `/${lang}${page}`;
      out.push({ source, canonical: `${SITE_URL}${source}` });
    }
  }
  return out;
}

const nextConfig: NextConfig = {
  images: {
    // Sadece Vercel Blob'dan gelen görseller optimize edilir — admin'in
    // serbest girdiği dış URL'ler next/image'ın domain-allowlist kontrolüne
    // takılmasın diye SmartImage bunları düz <img> olarak render eder.
    remotePatterns: [
      { protocol: "https", hostname: "*.public.blob.vercel-storage.com" },
    ],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
      // Dosya adlarında içerik hash'i veya sürüm var, içerik değişince ad da
      // değişir — bu yüzden süresiz önbelleklenebilir.
      {
        source: "/static-pages/assets/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
      // 3 statik sayfa × 5 dil — bkz. staticPageVariants() notu.
      ...staticPageVariants().map(({ source, canonical }) => ({
        source,
        headers: [
          ...staticPageHeaders,
          { key: "Link", value: `<${canonical}>; rel="canonical"` },
        ],
      })),
    ];
  },
  async redirects() {
    return [
      // Eski /platform URL'i kaldırıldı — içerik artık kök domain'de (/).
      // Kalıcı (308) yönlendirme, mevcut backlink/bookmark/Google indeksi
      // SEO değerini korur.
      { source: "/platform", destination: "/", permanent: true },
    ];
  },
  async rewrites() {
    return [
      { source: "/", destination: "/static-pages/platform/index.html" },
      { source: "/experiences", destination: "/static-pages/experiences/index.html" },
      { source: "/about", destination: "/static-pages/about/index.html" },
    ];
  },
};

export default nextConfig;
