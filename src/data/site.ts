export const SITE = {
  title: 'ARCHIVE BEHE',
  shortTitle: 'INDEX',
  author: 'Cheon Eunjae',
  tagline: 'a curated archive of apps, games, web tools, books, products, and build logs',
  description:
    '개인 포트폴리오 아카이브, 개발일지 기록, 그리고 출시 앱의 공식 지원 안내 사이트입니다.',
  email: 'support@example.com',
  githubUrl: 'https://github.com/example',
  locale: 'ko',
  copyrightYear: 2026,
} as const;

export const WORK_TYPES = ['App', 'Game', 'Web', 'Book', 'Product'] as const;
export type WorkType = (typeof WORK_TYPES)[number];

export const TYPE_GLYPH: Record<WorkType, string> = {
  App: '●',
  Game: '●',
  Web: '●',
  Book: '●',
  Product: '●',
};

export function formatDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}.${m}.${d}`;
}

export function formatIsoDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}
