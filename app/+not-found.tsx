import { Link, Stack } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { colors, fontSans } from '../src/theme';

export default function NotFoundScreen() {
  return (
    <>
      <Stack.Screen options={{ title: 'Page introuvable', headerShown: false }} />
      <View style={styles.container}>
        <Text style={styles.title}>404</Text>
        <Text style={styles.text}>Cette page n’existe pas.</Text>
        <Link href="/" style={styles.link}>
          Retour à l’accueil
        </Link>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.bg,
    padding: 24,
  },
  title: {
    fontFamily: fontSans,
    fontSize: 64,
    fontWeight: '700',
    color: colors.accent,
    marginBottom: 8,
  },
  text: {
    fontFamily: fontSans,
    fontSize: 16,
    color: colors.textMuted,
    marginBottom: 20,
  },
  link: {
    fontFamily: fontSans,
    fontSize: 15,
    fontWeight: '600',
    color: colors.accent,
  },
});
