// ---------------------------------------------------------------------------
// Hakemlik — tamamlanmış hakem değerlendirmeleri, yıl ve dergi bazında.
// /arastirma ve /en/research sayfalarındaki "Hakemlik" bölümü buradan beslenir.
// Yalnızca dergi adı ve sayı yazılır; makale başlığı ya da manuscript
// numarası yazılmaz. Yeni yıl için diziye yeni bir kayıt ekleyin.
// ---------------------------------------------------------------------------

export type ReviewedJournal = { journal: string; count: number };

export type ReviewYear = { year: number; journals: ReviewedJournal[] };

export const PEER_REVIEWS: ReviewYear[] = [
  {
    year: 2026,
    journals: [
      { journal: 'PLOS ONE', count: 2 },
      { journal: 'Cureus', count: 8 },
      { journal: 'Sleep and Breathing', count: 1 },
      { journal: 'Irish Journal of Medical Science', count: 1 },
      { journal: 'Diabetes, Obesity and Metabolism', count: 2 },
    ],
  },
];

/** Bir yıldaki toplam değerlendirme sayısı. */
export const reviewTotal = (y: ReviewYear) => y.journals.reduce((n, j) => n + j.count, 0);
