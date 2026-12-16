import { Image, StyleSheet, Text, View } from 'react-native';
import { colors, fontSans } from '../theme';
import { useResponsive } from '../responsive';
import { Container } from './ui';

const HIGHLIGHTS = ['Web', 'Mobile', 'API', 'IA & Data', 'DevOps'];

export default function About() {
  const { isMobile, contentWidth } = useResponsive();
  const visualWidth = isMobile ? '100%' : Math.floor(contentWidth * 0.36);

  return (
    <View style={styles.section}>
      <Container>
        <View style={[styles.row, isMobile && styles.rowMobile]}>
          <View style={[styles.visual, { width: visualWidth }, isMobile && { width: '100%' }]}>
            <Image
              source={require('../../assets/logo.png')}
              style={styles.logo}
              resizeMode="contain"
              accessibilityLabel="Logo Solution Numérique"
            />
            <Text style={styles.brand}>Solution Numérique</Text>
            <Text style={styles.brandSub}>Applications web & mobiles sur mesure</Text>
            <Text style={styles.location}>Bamako, Mali</Text>
            <Text style={styles.highlights}>{HIGHLIGHTS.join(' · ')}</Text>
          </View>

          <View style={[styles.textCol, isMobile && { alignItems: 'flex-start' }]}>
            <Text style={styles.tag}>À propos</Text>
            <Text style={styles.title} accessibilityRole="header">
              Derrière le code
            </Text>
            <Text style={styles.paragraph}>
              Nous sommes une équipe de développeurs full-stack basée à Bamako, fondateurs de
              Solution Numérique. Nous accompagnons écoles, cliniques, commerces et entreprises
              dans leur transformation digitale.
            </Text>
            <Text style={styles.paragraph}>
              Notre spécialité : transformer un besoin métier complexe en une application simple,
              rapide et fiable. Nous maîtrisons toute la chaîne — du design à la mise en
              production, en passant par l'hébergement, la maintenance et l'intelligence
              artificielle appliquée aux documents.
            </Text>

            <View style={styles.stats}>
              <View style={styles.stat}>
                <Text style={styles.statValue}>10+</Text>
                <Text style={styles.statLabel}>Projets</Text>
              </View>
              <View style={styles.stat}>
                <Text style={styles.statValue}>3+</Text>
                <Text style={styles.statLabel}>Sites en ligne</Text>
              </View>
              <View style={styles.stat}>
                <Text style={styles.statValue}>100%</Text>
                <Text style={styles.statLabel}>Sur mesure</Text>
              </View>
            </View>
          </View>
        </View>
      </Container>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    paddingVertical: 76,
    backgroundColor: colors.bgSoft,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 48,
  },
  rowMobile: {
    flexDirection: 'column',
    alignItems: 'stretch',
    gap: 32,
  },
  visual: {
    alignItems: 'center',
    paddingVertical: 36,
    paddingHorizontal: 24,
    borderRadius: 10,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
  },
  logo: {
    width: 150,
    height: 150,
    marginBottom: 14,
  },
  brand: {
    fontFamily: fontSans,
    fontSize: 19,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 6,
  },
  brandSub: {
    fontFamily: fontSans,
    fontSize: 13.5,
    color: colors.textMuted,
    textAlign: 'center',
    marginBottom: 16,
  },
  location: {
    fontFamily: fontSans,
    fontSize: 13,
    fontWeight: '600',
    color: colors.accent,
    marginBottom: 8,
  },
  highlights: {
    fontFamily: fontSans,
    fontSize: 12.5,
    color: colors.textMuted,
    textAlign: 'center',
  },
  textCol: {
    flex: 1,
    minWidth: 0,
  },
  tag: {
    fontFamily: fontSans,
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    color: colors.accent,
    marginBottom: 10,
  },
  title: {
    fontFamily: fontSans,
    fontSize: 32,
    lineHeight: 40,
    fontWeight: '700',
    letterSpacing: -0.5,
    color: colors.text,
    marginBottom: 18,
  },
  paragraph: {
    fontFamily: fontSans,
    fontSize: 15.5,
    lineHeight: 27,
    color: colors.textSecondary,
    marginBottom: 14,
  },
  stats: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 32,
    marginTop: 14,
    paddingTop: 22,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  stat: {
    minWidth: 72,
  },
  statValue: {
    fontFamily: fontSans,
    fontSize: 26,
    fontWeight: '700',
    color: colors.text,
    lineHeight: 32,
  },
  statLabel: {
    fontFamily: fontSans,
    fontSize: 13,
    color: colors.textMuted,
    marginTop: 2,
  },
});
