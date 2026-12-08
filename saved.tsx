import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { type Article } from './agenda';

const KEY = 'vikipedi.saved.v1';

function decode(raw: string | null): Article[] {
  if (raw === null) return [];
  const value: unknown = JSON.parse(raw);
  if (!Array.isArray(value)) throw new Error('Geçersiz kayıt');
  const items = new Map<number, Article>();
  for (const item of value) {
    if (!item || !Number.isInteger(item.pageid) || typeof item.titles?.normalized !== 'string' ||
        !Number.isFinite(item.views) || !Number.isFinite(item.rank)) {
      throw new Error('Geçersiz madde');
    }
    // İsteğe bağlı metinleri de kontrol ederek eski veya bozuk veriyi güvenle okuruz.
    const article: Article = {
      pageid: item.pageid, rank: item.rank, views: item.views,
      titles: { normalized: item.titles.normalized },
      description: typeof item.description === 'string' ? item.description : undefined,
      extract: typeof item.extract === 'string' ? item.extract : undefined,
      content_urls: typeof item.content_urls?.mobile?.page === 'string'
        ? { mobile: { page: item.content_urls.mobile.page } } : undefined,
      thumbnail: typeof item.thumbnail?.source === 'string' ? { source: item.thumbnail.source } : undefined,
    };
    items.set(article.pageid, article);
  }
  return [...items.values()];
}

type SavedState = {
  articles: Article[];
  ready: boolean;
  error: string;
  retry: () => void;
  setSaved: (article: Article, save: boolean) => void;
};

const SavedContext = createContext<SavedState | undefined>(undefined);

export function SavedProvider({ children }: { children: ReactNode }) {
  const [articles, setArticles] = useState<Article[]>([]);
  const current = useRef<Article[]>([]);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState('');
  const [attempt, setAttempt] = useState(0);
  const queue = useRef(Promise.resolve());
  const readFailed = useRef(false);

  useEffect(() => {
    let active = true;
    AsyncStorage.getItem(KEY).then(raw => {
      const restored = decode(raw);
      if (!active) return;
      current.current = restored;
      setArticles(restored);
      setReady(true);
      setError('');
      readFailed.current = false;
    }).catch(() => {
      if (!active) return;
      readFailed.current = true;
      setError('Kayıtlar okunamadı. Cihazdaki veriyi kontrol edip tekrar deneyin.');
    });
    return () => { active = false; };
  }, [attempt]);

  function persist(items: Article[]) {
    queue.current = queue.current.then(async () => {
      try {
        await AsyncStorage.setItem(KEY, JSON.stringify(items));
        setError('');
      } catch {
        setError('Kayıtlar cihaza yazılamadı. Değişiklikler için tekrar deneyin.');
      }
    });
  }

  function setSaved(article: Article, save: boolean) {
    if (!ready) return;
    const without = current.current.filter(item => item.pageid !== article.pageid);
    const next = save ? [...without, article] : without;
    current.current = next;
    setArticles(next);
    persist(next);
  }

  function retry() {
    if (readFailed.current) setAttempt(value => value + 1);
    else persist(current.current);
  }

  return (
    <SavedContext.Provider value={{ articles, ready, error, retry, setSaved }}>
      {children}
    </SavedContext.Provider>
  );
}

export function useSaved() {
  const state = useContext(SavedContext);
  if (!state) throw new Error('SavedProvider gerekli');
  return state;
}
