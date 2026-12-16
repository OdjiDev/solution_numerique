import { StyleSheet, Text, View } from 'react-native';
import { colors, fontSans } from '../theme';
import { gridItemWidth, useResponsive } from '../responsive';
import { Container, SectionHeader } from './ui';

const STACK: { title: string; items: string[] }[] = [
  {
    title: 'Backend',
    items: ['Java 17', 'Spring Boot', 'Spring Security', 'Django', 'FastAPI', 'NestJS', 'Laravel'],
  },
  {
    title: 'Frontend & Mobile',
    items: ['Angular', 'React', 'React Native', 'TypeScript', 'Flutter', 'Tailwind CSS'],
  },
  {
    title: 'Data & IA',
    items: ['Python', 'LangChain', 'ChromaDB', 'scikit-learn', 'RAG / Recherche sémantique'],
  },
  {
    title: 'Bases de données',
    items: ['MySQL', 'PostgreSQL', 'MongoDB', 'ChromaDB'],
  },
  {
    title: 'DevOps & Cloud',
    items: ['Docker & Compose', 'Nginx', 'Linux / VPS', 'Cloudflare', 'Git / GitHub'],
  },
];

function StackCard({
  group,
  width,
}: {
  group: (typeof STACK)[number];
  width: number;
}) {
  return (
    <View style={[styles.card, { width }]}>
      <Text style={styles.heading}>{group.title}</Text>
      <View>
        {group.items.map((item, index) => (
          <View
            key={item}
            style={[styles.itemRow, index === group.items.length - 1 && styles.itemRowLast]}
          >
            <Text style={styles.itemText}>{item}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

export default function StackSection() {
  const { isMobile, isTablet, contentWidth } = useResponsive();
  const columns = isMobile ? 1 : isTablet ? 2 : 3;
  const itemWidth = gridItemWidth(contentWidth, columns, 20);

  return (
    <View style={styles.section}>
      <Container>
        <SectionHeader
          tag="Technologies"
          title="Notre stack technique"
          subtitle="Des technologies modernes, éprouvées et adaptées à chaque projet."
        />
        <View style={styles.grid}>
          {STACK.map((group) => (
            <StackCard key={group.title} group={group} width={itemWidth} />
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
    padding: 22,
    borderRadius: 8,
    backgroundColor: colors.bgSoft,
    borderWidth: 1,
    borderColor: colors.border,
  },
  heading: {
    fontFamily: fontSans,
    fontSize: 11.5,
    fontWeight: '700',
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    color: colors.accent,
    marginBottom: 10,
  },
  itemRow: {
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  itemRowLast: {
    borderBottomWidth: 0,
    paddingBottom: 0,
  },
  itemText: {
    fontFamily: fontSans,
    fontSize: 14.5,
    color: colors.textSecondary,
  },
});
