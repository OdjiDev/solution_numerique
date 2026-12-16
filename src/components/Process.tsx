import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, fontSans } from '../theme';
import { gridItemWidth, useResponsive } from '../responsive';
import { Container, SectionHeader } from './ui';

const STEPS = [
  {
    number: '01',
    title: 'Découverte',
    text: 'Nous échangeons sur votre besoin, vos objectifs et vos contraintes. Nous vous proposons une solution adaptée.',
  },
  {
    number: '02',
    title: 'Conception',
    text: 'Maquettes, architecture technique, choix de la stack. Tout est validé avant le développement.',
  },
  {
    number: '03',
    title: 'Développement',
    text: 'Développement itératif avec des points réguliers. Vous voyez l’avancement en temps réel.',
  },
  {
    number: '04',
    title: 'Déploiement & Suivi',
    text: 'Mise en production, formation, et accompagnement pour la maintenance et les évolutions.',
  },
];

function StepCard({
  step,
  width,
}: {
  step: (typeof STEPS)[number];
  width: number;
}) {
  const [hovered, setHovered] = useState(false);
  return (
    <Pressable
      onHoverIn={() => setHovered(true)}
      onHoverOut={() => setHovered(false)}
      style={[styles.card, { width }, hovered && { borderTopColor: colors.accent }]}
    >
      <Text style={styles.number}>{step.number}</Text>
      <Text style={styles.title}>{step.title}</Text>
      <Text style={styles.text}>{step.text}</Text>
    </Pressable>
  );
}

export default function Process() {
  const { isMobile, isTablet, contentWidth } = useResponsive();
  const columns = isMobile ? 1 : isTablet ? 2 : 4;
  const itemWidth = gridItemWidth(contentWidth, columns, 24);

  return (
    <View style={styles.section}>
      <Container>
        <SectionHeader
          tag="Méthode"
          title="Comment nous travaillons ensemble"
          subtitle="Un processus clair, transparent et itératif, du premier échange à la mise en ligne."
        />
        <View style={styles.grid}>
          {STEPS.map((step) => (
            <StepCard key={step.number} step={step} width={itemWidth} />
          ))}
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
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 20,
  },
  card: {
    paddingTop: 18,
    borderTopWidth: 2,
    borderTopColor: colors.borderStrong,
  },
  number: {
    fontFamily: fontSans,
    fontSize: 12,
    fontWeight: '700',
    color: colors.accent,
    letterSpacing: 0.8,
    marginBottom: 12,
  },
  title: {
    fontFamily: fontSans,
    fontSize: 17,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 8,
  },
  text: {
    fontFamily: fontSans,
    fontSize: 14.5,
    lineHeight: 24,
    color: colors.textSecondary,
  },
});
