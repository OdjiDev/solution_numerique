import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, fontSans } from '../theme';
import { gridItemWidth, useResponsive } from '../responsive';
import { Container, SectionHeader } from './ui';

const TESTIMONIALS = [
  {
    text: "Solution Numérique a transformé notre gestion scolaire. Les bulletins, les notes et la communication avec les parents sont désormais automatisés. Un gain de temps énorme pour nos équipes.",
    initial: 'D',
    name: 'Direction',
    role: 'Collège Royal, Bamako',
  },
  {
    text: "Notre plateforme de gestion de stock tourne sans interruption depuis sa mise en ligne. L'équipe est réactive et à l'écoute. Une collaboration de confiance.",
    initial: 'G',
    name: 'Gestionnaire',
    role: 'Entreprise commerciale, Bamako',
  },
  {
    text: "Professionnalisme, écoute et respect des délais. Nous recommandons Solution Numérique pour tout projet d'application métier au Mali.",
    initial: 'C',
    name: 'Client',
    role: 'Cabinet de conseil',
  },
];

function TestimonialCard({
  item,
  width,
}: {
  item: (typeof TESTIMONIALS)[number];
  width: number;
}) {
  const [hovered, setHovered] = useState(false);
  return (
    <Pressable
      onHoverIn={() => setHovered(true)}
      onHoverOut={() => setHovered(false)}
      style={[styles.card, { width }, hovered && { borderColor: colors.borderStrong }]}
    >
      <Text style={styles.quoteText}>{item.text}</Text>
      <View style={styles.author}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{item.initial}</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.authorName}>{item.name}</Text>
          <Text style={styles.authorRole}>{item.role}</Text>
        </View>
      </View>
    </Pressable>
  );
}

export default function Testimonials() {
  const { isMobile, isTablet, contentWidth } = useResponsive();
  const columns = isMobile ? 1 : isTablet ? 2 : 3;
  const itemWidth = gridItemWidth(contentWidth, columns, 20);

  return (
    <View style={styles.section}>
      <Container>
        <SectionHeader
          tag="Témoignages"
          title="Ce que disent nos clients"
          subtitle="La confiance de nos clients est notre meilleure publicité."
        />
        <View style={styles.grid}>
          {TESTIMONIALS.map((item) => (
            <TestimonialCard key={item.name} item={item} width={itemWidth} />
          ))}
        </View>
      </Container>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    paddingVertical: 76,
    backgroundColor: colors.white,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 20,
  },
  card: {
    padding: 24,
    borderRadius: 8,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    display: 'flex',
    flexDirection: 'column',
  },
  quoteText: {
    fontFamily: fontSans,
    fontSize: 14.5,
    lineHeight: 25,
    color: colors.textSecondary,
    paddingLeft: 14,
    borderLeftWidth: 2,
    borderLeftColor: colors.accent,
    flexGrow: 1,
    marginBottom: 22,
  },
  author: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.accentSoft,
  },
  avatarText: {
    fontFamily: fontSans,
    fontSize: 14,
    fontWeight: '700',
    color: colors.accent,
  },
  authorName: {
    fontFamily: fontSans,
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 2,
  },
  authorRole: {
    fontFamily: fontSans,
    fontSize: 12.5,
    color: colors.textMuted,
  },
});
