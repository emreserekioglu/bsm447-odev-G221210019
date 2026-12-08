import { useEffect, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import {
  ActivityIndicator, Button, FlatList, Image, StyleSheet, Text, TextInput, View,
} from 'react-native';
import { type Article, formatViews, loadAgenda } from './agenda';

const PAGE_SIZE = 10;

export default function App() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [attempt, setAttempt] = useState(0);
  const [query, setQuery] = useState('');
  const [limit, setLimit] = useState(PAGE_SIZE);

  useEffect(() => {
    const controller = new AbortController();
    loadAgenda(controller.signal).then(items => {
      if (controller.signal.aborted) return;
      setArticles(items);
      setStatus('ready');
    }).catch(() => {
      if (!controller.signal.aborted) setStatus('error');
    });
    return () => controller.abort();
  }, [attempt]);

  const maxViews = articles.reduce((max, article) => Math.max(max, article.views), 0);
  const search = query.trim().toLocaleLowerCase('de-DE');
  const matches = articles.filter(article =>
    article.titles.normalized.toLocaleLowerCase('de-DE').includes(search),
  );

  return (
    <View style={styles.screen}>
      <StatusBar style="dark" />
      <Text accessibilityRole="header" style={styles.title}>Vikipedi Gündemi</Text>
      <Text style={styles.subtitle}>Almanca Vikipedi’nin en çok okunan maddeleri</Text>
      {status === 'loading' && <ActivityIndicator accessibilityLabel="Gündem yükleniyor" />}
      {status === 'error' && (
        <View>
          <Text>Gündem yüklenemedi.</Text>
          <Button title="Tekrar dene" onPress={() => {
            setStatus('loading');
            setAttempt(value => value + 1);
          }} />
        </View>
      )}
      {status === 'ready' && (
        <>
          <TextInput
            style={styles.search}
            accessibilityLabel="Başlığa göre ara"
            placeholder="Başlığa göre ara"
            placeholderTextColor="#526579"
            value={query}
            onChangeText={text => {
              setQuery(text);
              setLimit(PAGE_SIZE);
            }}
          />
          <FlatList
            data={matches.slice(0, limit)}
            keyExtractor={item => String(item.pageid)}
            keyboardShouldPersistTaps="handled"
            ListEmptyComponent={<Text>Sonuç bulunamadı</Text>}
            ListFooterComponent={limit < matches.length ? (
              <Button title="Daha fazla" onPress={() => setLimit(value => value + PAGE_SIZE)} />
            ) : undefined}
            renderItem={({ item }) => (
              <View style={styles.row}>
                <Text style={styles.rank}>{item.rank}</Text>
                <View style={styles.details}>
                  <Text style={styles.articleTitle}>{item.titles.normalized}</Text>
                  <Text>{formatViews(item.views)} görüntülenme</Text>
                  <View style={styles.track}>
                    <View style={[styles.bar, { width: maxViews ? `${100 * item.views / maxViews}%` : '0%' }]} />
                  </View>
                </View>
                <View style={styles.thumbnail}>
                  {item.thumbnail?.source && (
                    <Image source={{ uri: item.thumbnail.source }} style={styles.thumbnail} />
                  )}
                </View>
              </View>
            )}
          />
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#F5F7FA', paddingHorizontal: 18, paddingTop: 60, paddingBottom: 30 },
  title: { color: '#102840', fontSize: 28, fontWeight: '700' },
  subtitle: { color: '#40566D', marginVertical: 10 },
  search: { backgroundColor: 'white', color: '#102840', borderWidth: 1, borderColor: '#7990A3', borderRadius: 8, padding: 12, marginBottom: 8 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 12, borderBottomWidth: StyleSheet.hairlineWidth, borderColor: '#AAB8C4' },
  rank: { width: 30, color: '#40566D', fontWeight: '600' },
  details: { flex: 1, gap: 4 },
  articleTitle: { color: '#102840', fontSize: 17, fontWeight: '600' },
  track: { height: 5, backgroundColor: '#D6E2EB', borderRadius: 3, overflow: 'hidden' },
  bar: { height: '100%', backgroundColor: '#216D85' },
  thumbnail: { width: 48, height: 48, borderRadius: 4 },
});
