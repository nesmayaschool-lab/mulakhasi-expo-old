import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Stack, useLocalSearchParams, router } from 'expo-router';
import { colors } from '@/constants/colors';
import { t, resolveDefaultLocale, TranslationKey } from '@/i18n';

const locale = resolveDefaultLocale();
const KNOWN_SCREENS: TranslationKey[] = [
  'camera', 'translate', 'flashcards', 'quizzes', 'saved', 'stats', 'settings', 'upgrade',
];

export default function FeatureScreen() {
  const { screen } = useLocalSearchParams<{ screen: string }>();
  const key = (KNOWN_SCREENS as string[]).includes(screen) ? (screen as TranslationKey) : null;
  const title = key ? t(locale, key) : t(locale, 'appName');

  return (
    <View style={styles.screen}>
      <Stack.Screen options={{ title }} />
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.note}>{t(locale, 'underDevelopment')}</Text>
      <Pressable onPress={() => router.back()} style={styles.button}>
        <Text style={styles.buttonText}>{t(locale, 'back')}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.surface, padding: 24, justifyContent: 'center', gap: 16 },
  title: { fontSize: 24, fontWeight: '800', color: colors.violet, textAlign: 'center' },
  note: { fontSize: 15, color: colors.muted, textAlign: 'center' },
  button: { backgroundColor: colors.violet, padding: 16, borderRadius: 14 },
  buttonText: { color: colors.white, fontSize: 16, fontWeight: '700', textAlign: 'center' },
});
