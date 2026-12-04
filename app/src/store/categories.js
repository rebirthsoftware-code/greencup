// Ürün kategorileri: iki seviyeli menü (sahibinden tarzı).
// Ürün kartında `category` alanı alt kategori anahtarını tutar; yoksa addan tahmin edilir.

export const CATEGORIES = [
  { key: 'bardak', label: 'Bardaklar', subs: [{ key: 'bardak-sicak', label: 'Sıcak Bardaklar' }, { key: 'bardak-soguk', label: 'Soğuk Bardaklar' }] },
  { key: 'kapak', label: 'Kapaklar', subs: [{ key: 'kapak-sicak', label: 'Sıcak Kapaklar' }, { key: 'kapak-soguk', label: 'Soğuk Kapaklar' }] },
  { key: 'yan', label: 'Yan Malzemeler', subs: [{ key: 'yan', label: 'Yan Malzemeler' }] },
  { key: 'diger', label: 'Diğer', subs: [{ key: 'diger', label: 'Diğer' }] },
];

/** Seçim listesi için tüm alt kategoriler (form açılır listesi). */
export const SUB_OPTIONS = CATEGORIES.flatMap((c) => c.subs.map((s) => ({ value: s.key, label: c.subs.length > 1 ? `${c.label} › ${s.label}` : s.label })));
export const subLabel = (key) => CATEGORIES.flatMap((c) => c.subs).find((s) => s.key === key)?.label || 'Diğer';
export const parentOf = (sub) => CATEGORIES.find((c) => c.subs.some((s) => s.key === sub))?.key || 'diger';

const has = (n, ...words) => words.some((w) => n.includes(w));
/** Ürün adından kategori tahmini (kategori seçilmemiş eski ürünler için). */
export function guessCategory(name) {
  const n = String(name || '').toLocaleLowerCase('tr-TR');
  const cold = has(n, 'soğuk', 'soguk', 'pet', 'şeffaf', 'seffaf', 'buzlu', 'iced', 'cold');
  if (has(n, 'kapak')) return cold || has(n, 'deliksiz', 'dome', 'bombe', '95') ? 'kapak-soguk' : 'kapak-sicak';
  if (has(n, 'bardak', 'doublewall', 'double wall', 'karton', 'ripple', 'single wall', 'tek kat', 'çift kat') || /\d+\s*oz/.test(n)) return cold ? 'bardak-soguk' : 'bardak-sicak';
  if (has(n, 'pipet', 'peçete', 'pecete', 'mendil', 'şeker', 'seker', 'stick', 'karıştırıcı', 'karistirici', 'çanta', 'canta', 'taşıma', 'tasima', 'tutacak', 'manşon', 'manson', 'kaşık', 'kasik', 'bant', 'poşet', 'poset', 'kutu')) return 'yan';
  return 'diger';
}
/** Ürünün geçerli alt kategorisi (seçilmişse o, yoksa tahmin). */
export const productCategory = (p) => (p.category && SUB_OPTIONS.some((o) => o.value === p.category) ? p.category : guessCategory(p.name));
