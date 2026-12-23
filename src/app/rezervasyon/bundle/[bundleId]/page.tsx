import { notFound } from "next/navigation";
import { getBundleById, localizeBundle } from "@/lib/bundles";
import { getLang } from "@/lib/i18n";
import { getCurrency } from "@/lib/getCurrency";
import { t } from "@/lib/dictionary";
import ReservationForm from "../../[packageId]/ReservationForm";

// Reservation pages are personal flows — keep them out of search engines.
export const metadata = {
  robots: { index: false, follow: false },
};

export default async function BundleRezervasyonPage({
  params,
}: {
  params: Promise<{ bundleId: string }>;
}) {
  const { bundleId } = await params;
  const [rawBundle, lang, currency] = await Promise.all([getBundleById(Number(bundleId)), getLang(), getCurrency()]);

  if (!rawBundle || rawBundle.status !== "active") {
    notFound();
  }

  const bundle = localizeBundle(rawBundle, lang);

  return (
    <ReservationForm
      lang={lang}
      currency={currency}
      item={{
        kind: "bundle",
        id: bundle.id,
        title: bundle.title,
        imageUrls: bundle.image_url ? [bundle.image_url] : [],
        subtitle: `${(bundle.destinations || []).join(" – ")} · ${bundle.nights} ${t(bundle.nights === 1 ? "rez_night_one" : "rez_night", lang)}`,
        unitPrice: Number(bundle.price),
      }}
    />
  );
}
