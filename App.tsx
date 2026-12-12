import { useEffect, useState } from 'react';
import { createBottomTabNavigator, type BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { type CompositeScreenProps, NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator, type NativeStackScreenProps } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import {
  ActivityIndicator, Alert, Button, FlatList, Image, Linking, Pressable, ScrollView,
  StyleSheet, Text, TextInput, View,
} from 'react-native';
import { type Article, formatViews, loadAgenda } from './agenda';

import { SavedProvider, useSaved } from './saved';

const PAGE_SIZE = 10;

type RootStackParams = {
  Sekmeler: undefined;
  Detay: { article: Article };
};

type TabParams = { Liste: undefined; Kaydedilenler: undefined };
type TabProps<Name extends keyof TabParams> = CompositeScreenProps<
  BottomTabScreenProps<TabParams, Name>,
  NativeStackScreenProps<RootStackParams>
>;
const Tabs = createBottomTabNavigator<TabParams>();

function TabScreens() {
  return (
    <Tabs.Navigator screenOptions={{ tabBarIcon: () => null }}>
      <Tabs.Screen name="Liste" component={ListScreen} options={{ title: 'Vikipedi Gündemi', tabBarLabel: 'Liste' }} />
      <Tabs.Screen name="Kaydedilenler" component={SavedScreen} />
    </Tabs.Navigator>
  );
}

function StorageNotice() {
  const { error, retry } = useSaved();
  return error ? <View style={styles.notice}><Text accessibilityRole="alert">{error}</Text><Button title="Tekrar dene" onPress={retry} /></View> : null;
}

function SavedScreen({ navigation }: TabProps<'Kaydedilenler'>) {
  const { articles, ready } = useSaved();
  return (
    <View style={styles.screen}>
      {ready ? <FlatList
        data={articles}
        keyExtractor={item => String(item.pageid)}
        ListEmptyComponent={<Text>Henüz kayıt yok</Text>}
        renderItem={({ item }) => (
          <Pressable style={styles.row} accessibilityRole="button" onPress={() => navigation.navigate('Detay', { article: item })}>
            <Text style={styles.articleTitle}>{item.titles.normalized}</Text>
          </Pressable>
        )}
      /> : <ActivityIndicator accessibilityLabel="Kayıtlar yükleniyor" />}
    </View>
  );
}

const Stack = createNativeStackNavigator<RootStackParams>();

export default function App() {
  return (
    <SavedProvider>
      <NavigationContainer>
        <StatusBar style="dark" />
        <Stack.Navigator initialRouteName="Sekmeler">
          <Stack.Screen name="Sekmeler" component={TabScreens} options={{ headerShown: false }} />
          <Stack.Screen name="Detay" component={DetailScreen} options={{ headerBackTitle: 'Geri' }} />
        </Stack.Navigator>
        <StorageNotice />
      </NavigationContainer>
    </SavedProvider>
  );
}

function ListScreen({ navigation }: TabProps<'Liste'>) {
  const [articles, setArticles] = useState<Article[]>([]);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [attempt, setAttempt] = useState(0);
  const [reason, setReason] = useState('');
  const [query, setQuery] = useState('');
  const [limit, setLimit] = useState(PAGE_SIZE);

  useEffect(() => {
    const controller = new AbortController();
    loadAgenda(controller.signal).then(items => {
      if (controller.signal.aborted) return;
      setArticles(items);
      setStatus('ready');
    }).catch(error => {
      if (controller.signal.aborted) return;
      setReason(error instanceof Error ? error.message : String(error));
      setStatus('error');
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
      <Text style={styles.subtitle}>Almanca Vikipedi’nin en çok okunan maddeleri</Text>
      {status === 'loading' && <ActivityIndicator accessibilityLabel="Gündem yükleniyor" />}
      {status === 'error' && (
        <View>
          <Text>Gündem yüklenemedi.</Text>
          {reason !== '' && <Text style={{ fontSize: 12, color: '#40566D' }}>{reason}</Text>}
          <Button title="Tekrar dene" onPress={() => {
            setReason('');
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
              <Pressable
                accessibilityRole="button"
                style={styles.row}
                onPress={() => navigation.navigate('Detay', { article: item })}
              >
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
              </Pressable>
            )}
          />
        </>
      )}
    </View>
  );
}

function wikipediaUrl(value?: string) {
  if (!value) return;
  try {
    const url = new URL(value);
    if (url.protocol === 'https:' && url.hostname.endsWith('.wikipedia.org')) {
      return url.href;
    }
  } catch {
    // Geçersiz bağlantı için düğme gösterilmez.
  }
}

function DetailScreen({ route }: NativeStackScreenProps<RootStackParams, 'Detay'>) {
  const { article } = route.params;
  const { articles: saved, ready, setSaved } = useSaved();
  const isSaved = saved.some(item => item.pageid === article.pageid);
  const description = article.description?.trim();
  const extract = article.extract?.trim();
  const url = wikipediaUrl(article.content_urls?.mobile?.page);

  return (
    <ScrollView style={styles.detailScreen} contentContainerStyle={styles.detailContent}>
      <Text accessibilityRole="header" style={styles.title}>{article.titles.normalized}</Text>
      {description ? <Text style={styles.description}>{description}</Text> : null}
      {extract ? <Text style={styles.summary}>{extract}</Text> : null}
      <Button
        title={isSaved ? 'Kaydedilenlerden çıkar' : 'Kaydet'}
        disabled={!ready}
        onPress={() => setSaved(article, !isSaved)}
      />
      {url && (
        <Button title="Vikipedi’de aç" onPress={async () => {
          try {
            await Linking.openURL(url);
          } catch {
            Alert.alert('Bağlantı açılamadı', 'Vikipedi sayfasını açmak için tekrar deneyin.');
          }
        }} />
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  notice: { padding: 12, backgroundColor: '#FFF1CC' },
  screen: { flex: 1, backgroundColor: '#F5F7FA', paddingHorizontal: 18, paddingBottom: 30 },
  detailScreen: { flex: 1, backgroundColor: '#F5F7FA' },
  detailContent: { padding: 18, paddingBottom: 40, gap: 14 },
  description: { color: '#40566D', fontSize: 17 },
  summary: { color: '#102840', fontSize: 16, lineHeight: 24 },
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
