// Bundle duraklarından deneyim tipine basit eşleştirme. Hem /bundles filtresi
// hem /api/bundles/public (ana sayfa araması) buradan beslenir; ayrı listeler
// tutulunca arama, hiçbir pakette karşılığı olmayan seçenekler sunuyordu.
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

export function experienceTypesFor(destinations: string[] | null | undefined): string[] {
  return [...new Set((destinations || []).flatMap((d) => DEST_EXP_MAP[d] || []))];
}
