// Bayrak görselleri flag-icons paketinden gelir (angular.json → assets → "flags/<ülke kodu>.svg").
// Emoji bayraklar Windows'ta çizilmediği için uygulamada yalnızca bu görseller kullanılır.

// Dil kodu → bayrağı gösterilecek ülke kodu (dil kodu ile ülke kodu farklı olanlar)
const LANGUAGE_TO_COUNTRY: Record<string, string> = {
  en: 'gb', el: 'gr', ua: 'ua', uk: 'ua', ja: 'jp', zh: 'cn', ko: 'kr', ar: 'sa', he: 'il', hi: 'in',
  fa: 'ir', cs: 'cz', da: 'dk', sv: 'se', nb: 'no', nn: 'no', sl: 'si', et: 'ee', vi: 'vn', ms: 'my',
  sr: 'rs', bs: 'ba', sq: 'al', ka: 'ge', hy: 'am', kk: 'kz', ur: 'pk', bn: 'bd', ta: 'lk', ga: 'ie',
  ca: 'es-ct', eu: 'es-pv', gl: 'es-ga'
};

// Ülke kodu (TR, JP …) → bayrak dosyası; bilinmeyen kodlar için BM bayrağı
export function countryFlagUrl(code: string | null | undefined): string {
  const c = (code ?? '').trim().toLowerCase();
  return /^[a-z]{2}(-[a-z]{2,3})?$/.test(c) ? `flags/${c}.svg` : 'flags/un.svg';
}

// Dil kodu (tr, en, de …) → o dilin bayrağı
export function languageFlagUrl(code: string | null | undefined): string {
  const c = (code ?? '').trim().toLowerCase();
  return countryFlagUrl(LANGUAGE_TO_COUNTRY[c] ?? c);
}

// Görsel yüklenemezse (listede olmayan kod) BM bayrağı gösterilir
export function onFlagError(event: Event) {
  const img = event.target as HTMLImageElement;
  if (!img.src.endsWith('/flags/un.svg')) img.src = 'flags/un.svg';
}
