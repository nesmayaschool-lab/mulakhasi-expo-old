import { View, Text, Pressable, StyleSheet, ScrollView } from 'react-native';
import { router } from 'expo-router';
import { colors } from '@/constants/colors';
import { t, DEFAULT_LOCALE, TranslationKey } from '@/i18n';

const locale = DEFAULT_LOCALE;

const ITEMS: { key: TranslationKey; route: string }[] = [
  { key: 'camera', route: '/camera' },
  { key: 'translate', route: '/translate' },
  { key: 'flashcards', route: '/flashcards' },
  { key: 'quizzes', route: '/quizzes' },
  { key: 'saved', route: '/saved' },
  { key: 'stats', route: '/stats' },
  { key: 'settings', route: '/settings' },
];

export default function Home() {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.title}>{t(locale, 'appName')}</Text>
      <Text style={styles.tagline}>{t(locale, 'tagline')}</Text>
      <Text style={styles.welcome}>{t(locale, 'welcome')}</Text>
      {ITEMS.map((item) => (
        <Pressable
          key={item.key}
          onPress={() => router.push(item.route as never)}
          style={({ pressed }) => [styles.button, pressed && { opacity: 0.8 }]}
        >
          <Text style={styles.buttonText}>{t(locale, item.key)}</Text>
        </Pressable>
      ))}
      <Pressable onPress={() => router.push('/upgrade' as never)} style={[styles.button, styles.upgrade]}>
        <Text style={styles.buttonText}>{t(locale, 'upgrade')}</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.surface },
  content: { padding: 24, gap: 12 },
  title: { fontSize: 32, fontWeight: '800', color: colors.violet, textAlign: 'center' },
  tagline: { fontSize: 15, color: colors.muted, textAlign: 'center', marginBottom: 8 },
  welcome: { fontSize: 18, color: colors.ink, textAlign: 'center', marginBottom: 16 },
  button: { backgroundColor: colors.violet, padding: 16, borderRadius: 14 },
  upgrade: { backgroundColor: colors.fuchsia },
  buttonText: { color: colors.white, fontSize: 16, fontWeight: '700', textAlign: 'center' },
});
