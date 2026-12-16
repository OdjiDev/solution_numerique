import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, fontSans } from '../theme';
import { gridItemWidth, useResponsive } from '../responsive';
import { Container, SectionHeader } from './ui';

const SERVICES = [
  {
    title: 'Applications Web Métier',
    description:
      "Gestion scolaire, stock, e-learning, santé, ventes et facturation… des outils sur mesure adaptés à votre activité.",
  },
  {
    title: 'Applications Mobiles',
    description:
      "Applications cross-platform en Flutter ou React Native, disponibles sur Android et iOS avec une seule base de code.",
  },
  {
    title: 'API & Backend',
    description:
      "Architecture REST sécurisée avec Spring Boot, Django, FastAPI, NestJS ou Laravel ; authentification JWT et gestion des rôles.",
  },
  {
    title: 'Interfaces Modernes',
    description:
      "UI/UX responsive avec Angular, React ou React Native. Design moderne et expérience utilisateur optimale.",
  },
  {
    title: 'Déploiement & DevOps',
    description:
      "Dockerisation complète, VPS Linux, reverse proxy Nginx, Cloudflare (DNS, SSL, CDN) et intégration continue.",
  },
  {
    title: 'Maintenance & Support',
    description:
      "Accompagnement continu, corrections, évolutions, sauvegardes et monitoring de vos applications.",
  },
];

function ServiceCard({
  index,
  service,
  width,
}: {
  index: number;
  service: { title: string; description: string };
  width: number;
}) {
  const [hovered, setHovered] = useState(false);
  return (
    <Pressable
      onHoverIn={() => setHovered(true)}
      onHoverOut={() => setHovered(false)}
      style={[styles.card, { width }, hovered && { borderColor: colors.borderStrong }]}
    >
      <Text style={styles.number}>{String(index + 1).padStart(2, '0')}</Text>
      <Text style={styles.cardTitle}>{service.title}</Text>
      <Text style={styles.cardText}>{service.description}</Text>
    </Pressable>
  );
}

export default function Services() {
  const { isMobile, isTablet, contentWidth } = useResponsive();
  const columns = isMobile ? 1 : isTablet ? 2 : 3;
  const itemWidth = gridItemWidth(contentWidth, columns, 20);

  return (
    <View style={styles.section}>
      <Container>
        <SectionHeader
          tag="Services"
          title="Ce que nous vous proposons"
          subtitle="Des solutions digitales complètes pour digitaliser votre activité et gagner en productivité."
        />
        <View style={styles.grid}>
          {SERVICES.map((service, index) => (
            <ServiceCard key={service.title} index={index} service={service} width={itemWidth} />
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
    padding: 24,
    borderRadius: 8,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
  },
  number: {
    fontFamily: fontSans,
    fontSize: 12,
    fontWeight: '700',
    color: colors.accent,
    letterSpacing: 0.8,
    marginBottom: 14,
  },
  cardTitle: {
    fontFamily: fontSans,
    fontSize: 17,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 8,
  },
  cardText: {
    fontFamily: fontSans,
    fontSize: 14.5,
    lineHeight: 24,
    color: colors.textSecondary,
  },
});
