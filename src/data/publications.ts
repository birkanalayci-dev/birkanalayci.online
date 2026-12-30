// ---------------------------------------------------------------------------
// Yayınlar — yalnızca DOĞRULANMIŞ, Birkan'ın yazar olduğu çalışmalar.
// Künyeler yayıncı/DOI kayıtlarından teyit edilmiştir. Yeni yayın eklerken
// aynı yapıyı kullanın; "self: true" Birkan'ın adını vurgular.
// ---------------------------------------------------------------------------

export type Author = { name: string; self?: boolean };

export type Publication = {
  title: string;
  authors: Author[];
  venue: string;
  year: number;
  type: 'preprint' | 'article' | 'poster';
  url?: string;
  doi?: string;
  status?: { tr: string; en: string };
};

export const PUBLICATIONS: Publication[] = [
  // Hakemli sürüm, çevrimiçi yayın tarihi 21 Ekim 2026.
  {
    title:
      'DXA-measured lean and fat mass differences with incretin-based therapy versus comparators: a meta-analysis of phase 3 trials',
    authors: [
      { name: 'Birkan Alaycı', self: true },
      { name: 'Öykü Zeynep Gerçek' },
    ],
    venue: 'BMC Endocrine Disorders',
    year: 2026,
    type: 'article',
    url: 'https://doi.org/10.1186/s12902-026-02679-z',
    doi: '10.1186/s12902-026-02679-z',
    status: { tr: 'Çevrimiçi yayın · 21 Ekim 2026', en: 'Published online · 21 October 2026' },
  },
  // COSTEM 2026 poster bildirileri. Yazar adları, sırası ve poster numaraları
  // kongre sitesindeki özet PDF'lerinde basıldığı gibidir. Özet kitabı ya da
  // indeks kaydı yok (Kasım 2026 kontrolü).
  {
    title:
      'Outcomes and Prognostic Factors of Allogeneic Hematopoietic Stem Cell Transplantation in Patients Aged ≥65 Years with Acute Myeloid Leukemia: A Single-Center Retrospective Analysis',
    authors: [
      { name: 'Gülkan Özkan' },
      { name: 'Deniz Gören' },
      { name: 'Birkan Alaycı', self: true },
      { name: 'Nurcan Özçelik' },
      { name: 'Emine Tülay Özçelik' },
      { name: 'Mutlu Arat' },
    ],
    venue:
      '11th Congress on Controversies in Stem Cell Transplantation and Cellular Therapies (COSTEM 2026), Berlin, Germany · 1–4 October 2026 · Poster #18',
    year: 2026,
    type: 'poster',
    url: 'https://costem.cme-congresses.com/wp-content/uploads/2026/08/Abstract-20.pdf',
  },
  {
    title:
      'Allogeneic Hematopoietic Stem Cell Transplantation in Myelofibrosis: Risk Stratification Using MTSS and EBMT Score — A Single-Center Experience',
    authors: [
      { name: 'Gülkan Özkan' },
      { name: 'Deniz Gören' },
      { name: 'Birkan Alaycı', self: true },
      { name: 'Nurcan Özçelik' },
      { name: 'Emine Tülay Özçelik' },
      { name: 'Mutlu Arat' },
    ],
    venue:
      '11th Congress on Controversies in Stem Cell Transplantation and Cellular Therapies (COSTEM 2026), Berlin, Germany · 1–4 October 2026 · Poster #4',
    year: 2026,
    type: 'poster',
    url: 'https://costem.cme-congresses.com/wp-content/uploads/2026/08/Abstract-5.pdf',
  },
  {
    title:
      'Outcomes of Second Allogeneic Hematopoietic Stem Cell Transplantation in Patients with Acute Leukemia: A Single-Center Retrospective Analysis',
    authors: [
      { name: 'Gülkan Özkan' },
      { name: 'Deniz Gören' },
      { name: 'Birkan Alaycı', self: true },
      { name: 'Emine Tülay Özçelik' },
      { name: 'Mutlu Arat' },
    ],
    venue:
      '11th Congress on Controversies in Stem Cell Transplantation and Cellular Therapies (COSTEM 2026), Berlin, Germany · 1–4 October 2026 · Poster #19',
    year: 2026,
    type: 'poster',
    url: 'https://costem.cme-congresses.com/wp-content/uploads/2026/08/Abstract-22.pdf',
  },
  {
    title:
      'When Trimethoprim-Sulfamethoxazole Turns Pernicious: Type 4 Renal Tubular Acidosis in a Diabetic Patient With Sjögren’s Syndrome',
    authors: [
      { name: 'Öykü Zeynep Gerçek' },
      { name: 'Birkan Alaycı', self: true },
      { name: 'Fatih Borlu' },
    ],
    venue: 'Cureus 2025;17(9):e91588',
    year: 2025,
    type: 'article',
    url: 'https://doi.org/10.7759/cureus.91588',
    doi: '10.7759/cureus.91588',
  },
  {
    title: 'Frequency of Metabolic Syndrome in Paget’s Disease of Bone',
    authors: [
      { name: 'Rumeysa Selvinaz Erol' },
      { name: 'Esra Çil Şen' },
      { name: 'Feyza Yener Öztürk' },
      { name: 'Birkan Alaycı', self: true },
      { name: 'Yüksel Altuntaş' },
    ],
    venue: 'Med Bull Sisli Etfal Hosp 2022;56(3):360–364',
    year: 2022,
    type: 'article',
    url: 'https://doi.org/10.14744/SEMB.2021.78861',
    doi: '10.14744/SEMB.2021.78861',
  },
  {
    title:
      'İnciraltı Yerleşkesinde Biyoistatistik ve Biyoinformatik Program Kullanım Sıklığı ve Farkındalığı',
    authors: [
      { name: 'Çalıbaşı G' },
      { name: 'Kaçar KG' },
      { name: 'Doğan Y' },
      { name: 'Tarı M' },
      { name: 'Sarı B' },
      { name: 'Tonç S' },
      { name: 'Başaran B' },
      { name: 'Alizade N' },
      { name: 'Alaycı B', self: true },
      { name: 'Engin OT' },
      { name: 'Canbeldek M' },
      { name: 'Alashqar A' },
      { name: 'Amirfalla A' },
      { name: 'Dağdeviren K' },
      { name: 'Akbarpour M' },
      { name: 'Uysal T' },
      { name: 'Çakıroğlu E' },
      { name: 'Baskın Y' },
      { name: 'Ellidokuz H' },
    ],
    venue: 'Dokuz Eylül Üniversitesi Tıp Fakültesi Dergisi 2014;28(2):45–50',
    year: 2014,
    type: 'article',
    url: 'https://doi.org/10.18614/deutfd.60271',
    doi: '10.18614/deutfd.60271',
  },
];
