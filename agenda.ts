export type Article = {
  pageid: number;
  rank: number;
  titles: { normalized: string };
  views: number;
  description?: string;
  extract?: string;
  content_urls?: { mobile?: { page?: string } };
  thumbnail?: { source: string };
};

type Feed = { mostread?: { articles?: Article[] } };

export async function loadAgenda(signal: AbortSignal): Promise<Article[]> {
  const date = new Date();
  for (let attempt = 0; attempt < 2; attempt++) {
    date.setUTCDate(date.getUTCDate() - 1);
    const path = date.toISOString().slice(0, 10).replace(/-/g, '/');
    const response = await fetch(
      'https://de.wikipedia.org/api/rest_v1/feed/featured/' + path,
      {
        signal,
        headers: {
          'User-Agent': 'VikipediGundemi/1.0 (BSM447 odev; https://github.com/emreserekioglu/bsm447-odev-G221210019)',
          Accept: 'application/json',
        },
      },
    );
    if (!response.ok) throw new Error(`Gündem alınamadı (HTTP ${response.status}).`);
    const feed: Feed = await response.json();
    const articles = feed.mostread?.articles ?? [];
    if (articles.length > 0) return articles;
  }
  return [];
}

const numberFormat = new Intl.NumberFormat('tr-TR', { maximumFractionDigits: 1 });

export function formatViews(views: number): string {
  if (views >= 1_000_000) return numberFormat.format(views / 1_000_000) + ' Mn';
  if (views >= 1_000) return numberFormat.format(views / 1_000) + ' B';
  return numberFormat.format(views);
}
