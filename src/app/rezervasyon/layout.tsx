import VamNavbar from "@/app/components/VamNavbar";
import VamFooter from "@/app/components/VamFooter";
import { getLang } from "@/lib/i18n";
import { getCurrency } from "@/lib/getCurrency";
import "@/app/vam-content.css";

// Paket ve bundle rezervasyonunun ortak çerçevesi — dönüşümün olduğu ekranda
// da sitenin geri kalanıyla aynı navbar, footer ve marka fontları görünsün.
export default async function RezervasyonLayout({ children }: { children: React.ReactNode }) {
  const [lang, currency] = await Promise.all([getLang(), getCurrency()]);

  return (
    <div className="vc-root">
      <VamNavbar lang={lang} currency={currency} />
      <main>{children}</main>
      <VamFooter lang={lang} />
    </div>
  );
}
