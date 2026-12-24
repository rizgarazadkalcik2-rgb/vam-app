"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { localizeBundle, type VamBundle } from "@/lib/bundles";
import { chip, t, type Lang } from "@/lib/dictionary";
import { formatPrice, type Currency } from "@/lib/currency";
import SmartImage from "@/app/components/SmartImage";

// Az pakette filtre şeridi fotoğrafların önüne geçiyor; ancak liste bu sayıya
// ulaşınca gösterilir.
const MIN_BUNDLES_FOR_FILTERS = 8;

const EXP_TYPES = ["Tümü", "Arkeoloji", "Tarih", "Doğa", "Kültür", "Gastronomi"];

// Basit eşleştirme: bundle destinasyon ismi → deneyim tipi
const DEST_EXP_MAP: Record<string, string[]> = {
  "Göbeklitepe": ["Arkeoloji", "Tarih"],
  "Harran": ["Tarih", "Kültür"],
  "Mardin": ["Kültür", "Mimari"],
  "Van": ["Tarih", "Doğa"],
  "Diyarbakır": ["Tarih", "Kültür"],
  "Hasankeyf": ["Tarih", "Arkeoloji"],
  "Midyat": ["Kültür", "Mimari"],
  "Nemrut Dağı": ["Arkeoloji", "Tarih"],
  "Adıyaman": ["Tarih"],
  "Kahta": ["Tarih"],
};

function bundleMatchesExp(b: VamBundle, exp: string): boolean {
  if (exp === "Tümü") return true;
  return (b.destinations || []).some(d => (DEST_EXP_MAP[d] || []).includes(exp));
}

function bundleMatchesDest(b: VamBundle, dest: string): boolean {
  if (!dest || dest === "Tümü") return true;
  return (b.destinations || []).some(d =>
    d.toLowerCase().includes(dest.toLowerCase())
  );
}

export default function BundlesClient({
  bundles,
  initialDest,
  initialExp,
  initialGuests,
  initialDate,
  lang = "TR",
  currency = "TRY",
}: {
  bundles: VamBundle[];
  initialDest: string;
  initialExp: string;
  initialGuests: number;
  initialDate: string;
  lang?: Lang;
  currency?: Currency;
}) {
  const [filterDest, setFilterDest] = useState(initialDest || "Tümü");
  const [filterExp, setFilterExp]   = useState(initialExp  || "Tümü");

  const hasFilters = (filterDest && filterDest !== "Tümü") || (filterExp && filterExp !== "Tümü");

  const filtered = useMemo(() => {
    return bundles.filter(b =>
      bundleMatchesDest(b, filterDest) && bundleMatchesExp(b, filterExp)
    );
  }, [bundles, filterDest, filterExp]);

  const destOptions = useMemo(() => {
    const all = new Set<string>();
    bundles.forEach(b => (b.destinations || []).forEach(d => all.add(d)));
    return ["Tümü", ...Array.from(all).sort()];
  }, [bundles]);

  const clearFilters = () => { setFilterDest("Tümü"); setFilterExp("Tümü"); };
  const showFilterBar = bundles.length >= MIN_BUNDLES_FOR_FILTERS;

  return (
    <>
      <div className="vc-pagehead">
        <div className="vc-eyebrow">{t("bundle_eyebrow", lang)}</div>
        <h1 className="vc-h1">{t("bundle_h1", lang)}</h1>
        <p className="vc-lede">
          {t("bundle_lede", lang)}
          {initialGuests > 0 && (
            <span style={{ marginInlineStart: 6, color: "var(--color-primary)", fontWeight: 600 }}>
              · {initialGuests} {t("bundle_guests_suffix", lang)}
            </span>
          )}
          {initialDate && (() => {
            // `new Date("YYYY-MM-01")` ISO string'i UTC gece yarısı olarak ayrıştırır;
            // UTC'nin batısındaki (ör. Amerika kıtası) ziyaretçilerde toLocaleDateString
            // bunu yerel saatte hep BİR ÖNCEKİ gün/ay olarak gösterir. Yıl/ay'ı
            // Date constructor'ına doğrudan (yerel bileşenler olarak) vererek bunu önlüyoruz.
            const [y, m] = initialDate.split("-").map(Number);
            const localDate = new Date(y, (m || 1) - 1, 1);
            return (
              <span style={{ marginInlineStart: 6, color: "var(--color-primary)", fontWeight: 600 }}>
                · {localDate.toLocaleDateString(lang === "DE" ? "de-DE" : lang === "EN" ? "en-US" : lang === "KU" ? "ku" : lang === "CKB" ? "ckb" : "tr-TR", { month: "long", year: "numeric" })}
              </span>
            );
          })()}
        </p>
      </div>

      {/* Ana sayfadaki arama ?dest= / ?exp= ile filtreli gelebilir — şerit gizliyken
          de hangi filtrenin açık olduğu görünmeli ve kaldırılabilmeli. */}
      {!showFilterBar && hasFilters && filtered.length > 0 && (
        <div className="vc-route-filter">
          <span>{[filterDest, filterExp].filter((f) => f !== "Tümü").map((f) => chip(f, lang)).join(" · ")}</span>
          <button onClick={clearFilters}>{t("clear_filters", lang)}</button>
        </div>
      )}

      {/* Filtre şeridi */}
      {showFilterBar && <div style={{
        maxWidth: 1100, margin: "0 auto", padding: "0 24px 20px",
        display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center",
      }}>
        <span style={{ fontSize: 12, color: "var(--text-muted)", fontFamily: "var(--font-label)", letterSpacing: "0.1em", textTransform: "uppercase" }}>
          {t("bundle_label_destination", lang)}
        </span>
        {destOptions.map(d => (
          <button key={d}
            className={`vc-chip${filterDest === d ? " active" : ""}`}
            onClick={() => setFilterDest(d)}
            style={{ cursor: "pointer" }}>
            {chip(d, lang)}
          </button>
        ))}
        <span style={{ width: 1, height: 24, background: "var(--border-subtle)", margin: "0 4px" }} />
        <span style={{ fontSize: 12, color: "var(--text-muted)", fontFamily: "var(--font-label)", letterSpacing: "0.1em", textTransform: "uppercase" }}>
          {t("bundle_label_experience", lang)}
        </span>
        {EXP_TYPES.map(e => (
          <button key={e}
            className={`vc-chip${filterExp === e ? " active" : ""}`}
            onClick={() => setFilterExp(e)}
            style={{ cursor: "pointer" }}>
            {chip(e, lang)}
          </button>
        ))}
        {hasFilters && (
          <button
            onClick={clearFilters}
            style={{ fontSize: 12, color: "var(--color-primary)", background: "none", border: "none", cursor: "pointer", padding: "0 4px" }}>
            {t("clear_filters", lang)}
          </button>
        )}
        <span style={{ marginInlineStart: "auto", fontSize: 12, color: "var(--text-muted)" }}>
          {filtered.length} {t("bundle_singular", lang)}
        </span>
      </div>}

      {filtered.length === 0 ? (
        <div className="vc-empty">
          <div style={{ fontSize: 32, marginBottom: 12 }}>🔍</div>
          <div>{t("bundle_empty", lang)}</div>
          <button
            onClick={clearFilters}
            style={{
              marginTop: 14, padding: "10px 20px", background: "var(--color-primary)",
              color: "#fff", border: "none", borderRadius: 6, fontSize: 13,
              cursor: "pointer", fontWeight: 600,
            }}>
            {t("bundle_show_all", lang)}
          </button>
        </div>
      ) : (
        <div className="vc-routes">
          {filtered.map((raw, i) => {
            const b = localizeBundle(raw, lang);
            return (
              <Link key={b.id} className="vc-route" href={`/bundles/${b.slug}`}>
                <div className="vc-route-media">
                  {b.image_url ? (
                    <SmartImage
                      src={b.image_url}
                      alt={b.title}
                      fill
                      sizes="(max-width: 860px) 100vw, 620px"
                      eager={i < 2}
                    />
                  ) : (
                    <span className="vc-card-letter">{b.title[0]}</span>
                  )}
                  {b.badge && <span className="vc-route-badge">{b.badge}</span>}
                </div>
                <div className="vc-route-body">
                  <div className="vc-route-meta">
                    {b.nights} {t(b.nights === 1 ? "bundle_night_one" : "bundle_night", lang)} · {b.nights + 1} {t("bundle_day", lang)}
                  </div>
                  <h2 className="vc-route-title">{b.title}</h2>
                  <p className="vc-route-desc">{b.description}</p>
                  <dl className="vc-route-facts">
                    {(b.destinations || []).length > 0 && (
                      <div>
                        <dt>{t("bundle_route_title", lang)}</dt>
                        <dd>{(b.destinations || []).join(" · ")}</dd>
                      </div>
                    )}
                    {(b.includes || []).length > 0 && (
                      <div>
                        <dt>{t("bundle_includes_title", lang)}</dt>
                        <dd>{(b.includes || []).join(" · ")}</dd>
                      </div>
                    )}
                  </dl>
                  <div className="vc-route-foot">
                    <div className="vc-route-amount">
                      <span className="vc-route-price">{formatPrice(Number(b.price), currency)}</span>
                      {b.original_price && (
                        <span className="vc-price-old">{formatPrice(Number(b.original_price), currency)}</span>
                      )}
                      <span className="vc-route-per">{t("bundle_per_person", lang)}</span>
                    </div>
                    <span className="vc-route-cta">{t("bundle_view_route", lang)}</span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </>
  );
}
