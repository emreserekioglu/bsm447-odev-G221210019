import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.screen}>
      <StatusBar style="dark" />
      <Text accessibilityRole="header" style={styles.title}>
        Vikipedi Gündemi
      </Text>
      <Text style={styles.description}>
        Almanca Vikipedi’nin en çok okunan maddeleri
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F5F7FA',
    padding: 24,
  },
  title: {
    color: '#102840',
    fontSize: 28,
    fontWeight: '700',
    textAlign: 'center',
  },
  description: {
    color: '#40566D',
    fontSize: 16,
    marginTop: 8,
    textAlign: 'center',
  },
});
