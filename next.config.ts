import type { NextConfig } from "next";

// GÜVENLİK: 'unsafe-eval' sadece 3 statik bundler sayfasının (/, /about,
// /experiences) tarayıcı-içi Babel Standalone JSX derlemesi için gerekli —
// bu sayfalar eval()/Function() kullanarak JSX'i çalışma zamanında derliyor.
// Next.js'in kendi derlenmiş bundle'ları (admin paneli, giriş, rezervasyon
// formu, API route'ları dahil TÜM diğer sayfalar) asla eval() çağırmaz.
// Önceden bu direktif SİTE GENELİNDE açıktı — en yüksek değerli saldırı
// yüzeyi olan admin/giriş sayfalarını gereksiz yere zayıflatıyordu (bir XSS
// enjeksiyon noktası bulunursa 'unsafe-eval', sınırlı bir string enjeksiyonunu
// tam kod çalıştırmaya çevirebilir). Aşağıda genel politika 'unsafe-eval'
// OLMADAN tanımlanıyor; sadece 3 statik sayfa için ayrı, daha gevşek bir
// politika ekleniyor (bkz. headers() içindeki route'a özel girdiler) —
// Next.js aynı header anahtarı için örtüşen path'lerde SONRAKİ eşleşmeyi
// kullanır (üzerine yazar, birleştirmez); bu, npm run build + npm start ile
// doğrudan HTTP başlıkları okunarak doğrulandı.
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

const STATIC_PAGE_CSP =
  "default-src 'self'; " +
  "script-src 'self' 'unsafe-inline' 'unsafe-eval' blob:; " +
  "style-src 'self' 'unsafe-inline'; " +
  // DİKKAT: buradaki blob: ZORUNLU ve STRICT_CSP'dekinden farkı budur.
  // Bu 3 sayfa fontlarını base64 manifestten URL.createObjectURL ile blob:
  // URL'e çeviriyor. blob: olmadan CSP her @font-face'i engelliyordu ve
  // vitrin sayfaları Georgia'ya düşüyordu (canlıda ölçüldü: 27 font
  // "error", 72 CSP ihlali, Cormorant/Cinzel/Outfit üçü de yüklenmiyor).
  // STRICT_CSP'ye EKLEME — oradaki sayfalar fontları /fonts/*.woff2'den
  // self-host ediyor, blob:'a ihtiyaçları yok.
  "font-src 'self' data: blob:; " +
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

// 3 statik bundler sayfası (/, /about, /experiences) için başlık seti.
// DİKKAT: bu sayfalar public/static-pages/... altına rewrite edildiği için
// yukarıdaki "/:path*" girdisi bunlara UYGULANMIYOR (canlıda doğrulandı:
// HSTS başlığı bu 3 sayfada eksikti, diğerlerinde vardı). Bu yüzden genel
// güvenlik başlıklarını burada tekrar ediyoruz; sadece CSP'yi Babel
// Standalone'un ihtiyaç duyduğu gevşek sürümüyle değiştiriyoruz.
const staticPageHeaders = [
  ...securityHeaders.filter((h) => h.key !== "Content-Security-Policy"),
  // Bu sayfalar deploy sonrası CDN'de eski halleriyle takılı kalabiliyordu —
  // "must-revalidate" her istekte orijinle doğrulama yapılmasını zorunlu kılar.
  { key: "Cache-Control", value: "public, max-age=0, must-revalidate" },
  { key: "Content-Security-Policy", value: STATIC_PAGE_CSP },
];

const SITE_URL = "https://visitvam.com";
const STATIC_PAGES = ["/", "/about", "/experiences"] as const;
// TR öneksizdir (bkz. src/middleware.ts) — bu yüzden listede yok.
const LANG_PREFIXES = ["de", "en", "ku", "ckb"] as const;

// Statik sayfaların TÜM dil varyantları, her biri kendi canonical'ıyla.
//
// NEDEN: next.config headers()/rewrites() isteğin GELDİĞİ yolu görür,
// middleware'in rewrite ettiği hâlini değil. Yani "/" kuralı "/de"ye
// uygulanmıyordu ve /de, /de/about, /ckb ... STRICT_CSP alıyordu —
// canlıda ölçüldü. Statik sayfaların gevşek CSP'si ve must-revalidate'i
// bu varyantlara hiç ulaşmıyordu.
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
      // 3 statik bundler sayfası × 5 dil — bkz. staticPageVariants() notu.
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
