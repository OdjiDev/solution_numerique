import { useState } from 'react';
import {
  Linking,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { colors, fontSans } from '../theme';
import { useResponsive } from '../responsive';
import { useScroll } from '../ScrollContext';
import { projects } from '../data/projects';
import { ActionButton, Container, webPointer } from './ui';

const RECENT = projects.filter((p) => p.status === 'online');

function openExternal(url: string) {
  if (Platform.OS === 'web') {
    if (typeof window !== 'undefined') window.open(url, '_blank', 'noopener,noreferrer');
    return;
  }
  Linking.openURL(url);
}

function RecentProject({
  title,
  category,
  url,
  domain,
}: {
  title: string;
  category: string;
  url: string;
  domain: string;
}) {
  const [hovered, setHovered] = useState(false);
  return (
    <Pressable
      onPress={() => openExternal(url)}
      onHoverIn={() => setHovered(true)}
      onHoverOut={() => setHovered(false)}
      accessibilityRole="link"
      accessibilityLabel={`${title} — ${domain}`}
      style={[styles.recentRow, webPointer]}
    >
      <View style={{ flex: 1, minWidth: 0 }}>
        <Text style={[styles.recentTitle, hovered && { color: colors.accent }]}>
          {title}
        </Text>
        <Text style={styles.recentMeta} numberOfLines={1}>
          {category} · {domain}
        </Text>
      </View>
      <Text style={[styles.recentArrow, hovered && { color: colors.accent }]}>↗</Text>
    </Pressable>
  );
}

export default function Hero() {
  const { scrollToSection } = useScroll();
  const { isMobile, isTablet, isDesktop } = useResponsive();
  const titleSize = isMobile ? 34 : isTablet ? 42 : 50;

  return (
    <View style={styles.hero}>
      <Container>
        <View style={[styles.layout, !isDesktop && { flexDirection: 'column', gap: 40 }]}>
          <View style={[styles.textCol, !isDesktop && { maxWidth: '100%' }]}>
            <Text style={styles.eyebrow}>Développement web & mobile · Bamako, Mali</Text>
            <Text
              accessibilityRole="header"
              style={[styles.title, { fontSize: titleSize, lineHeight: titleSize * 1.18 }]}
            >
              Nous transformons vos idées en{' '}
              <Text style={{ color: colors.accent }}>solutions digitales</Text> performantes
            </Text>
            <Text style={styles.subtitle}>
              Équipe full-stack et fondateurs de Solution Numérique. Nous concevons des
              applications web et mobiles métier sur mesure, de la conception à la mise en
              production.
            </Text>
            <View style={styles.actions}>
              <ActionButton
                label="Démarrer un projet"
                onPress={() => scrollToSection('contact')}
              />
              <ActionButton
                label="Voir nos réalisations"
                variant="secondary"
                onPress={() => scrollToSection('projets')}
              />
            </View>
            <Text style={styles.techLine}>
              Spring Boot · Angular · React · React Native · Flutter · Django · FastAPI · NestJS ·
              Laravel · Python · Docker
            </Text>
          </View>

          <View style={[styles.recentCard, !isDesktop && { width: '100%' }]}>
            <Text style={styles.recentHeading}>Projets récents</Text>
            {RECENT.map((project) => (
              <RecentProject
                key={project.id}
                title={project.title}
                category={project.category}
                url={project.url!}
                domain={project.displayUrl!}
              />
            ))}
            <View style={styles.recentFooter}>
              <Text style={styles.recentFooterText}>
                {RECENT.length} sites en ligne · {projects.length} projets réalisés
              </Text>
            </View>
          </View>
        </View>
      </Container>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: {
    paddingTop: 128,
    paddingBottom: 72,
    backgroundColor: colors.white,
  },
  layout: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 56,
  },
  textCol: {
    flex: 1,
    maxWidth: 660,
  },
  eyebrow: {
    fontFamily: fontSans,
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 1.3,
    textTransform: 'uppercase',
    color: colors.accent,
    marginBottom: 16,
  },
  title: {
    fontFamily: fontSans,
    fontWeight: '700',
    letterSpacing: -1,
    color: colors.text,
    marginBottom: 20,
  },
  subtitle: {
    fontFamily: fontSans,
    fontSize: 16.5,
    lineHeight: 28,
    color: colors.textSecondary,
    maxWidth: 580,
    marginBottom: 30,
  },
  actions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 28,
  },
  techLine: {
    fontFamily: fontSans,
    fontSize: 13,
    lineHeight: 22,
    color: colors.textMuted,
  },
  recentCard: {
    width: 380,
    backgroundColor: colors.bgSoft,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 20,
    paddingTop: 18,
  },
  recentHeading: {
    fontFamily: fontSans,
    fontSize: 11.5,
    fontWeight: '700',
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    color: colors.textMuted,
    marginBottom: 6,
  },
  recentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 14,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  recentTitle: {
    fontFamily: fontSans,
    fontSize: 15,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 2,
  },
  recentMeta: {
    fontFamily: fontSans,
    fontSize: 12.5,
    color: colors.textMuted,
  },
  recentArrow: {
    fontFamily: fontSans,
    fontSize: 16,
    color: colors.textMuted,
  },
  recentFooter: {
    paddingVertical: 14,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  recentFooterText: {
    fontFamily: fontSans,
    fontSize: 12.5,
    color: colors.textMuted,
  },
});
