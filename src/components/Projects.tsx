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
import { gridItemWidth, useResponsive } from '../responsive';
import {
  projectFilters,
  projects,
  statusMeta,
  type Project,
  type ProjectFilter,
} from '../data/projects';
import { useScroll } from '../ScrollContext';
import { Container, SectionHeader, Tag, webPointer } from './ui';

function openExternal(url: string) {
  if (Platform.OS === 'web') {
    if (typeof window !== 'undefined') window.open(url, '_blank', 'noopener,noreferrer');
    return;
  }
  Linking.openURL(url);
}

function ProjectCard({
  project,
  width,
  onDemoRequest,
}: {
  project: Project;
  width: number;
  onDemoRequest: () => void;
}) {
  const [hovered, setHovered] = useState(false);
  const [linkHovered, setLinkHovered] = useState(false);
  const meta = statusMeta[project.status];

  const handleAction = () => {
    if (project.url) {
      openExternal(project.url);
    } else if (project.demoOnRequest) {
      onDemoRequest();
    }
  };

  return (
    <View style={[styles.card, { width }, hovered && { borderColor: colors.borderStrong }]}>
      <Pressable
        onHoverIn={() => setHovered(true)}
        onHoverOut={() => setHovered(false)}
        style={styles.cardInner}
      >
        <View style={styles.topRow}>
          <Text style={[styles.status, { color: meta.color }]}>{meta.label}</Text>
          {project.year ? <Text style={styles.year}>{project.year}</Text> : null}
        </View>

        <Text style={styles.title}>{project.title}</Text>
        <Text style={styles.category}>{project.category}</Text>
        <Text style={styles.description}>{project.description}</Text>

        <View style={styles.tags}>
          {project.stack.map((tech) => (
            <Tag key={tech} label={tech} />
          ))}
        </View>

        <Pressable
          onPress={handleAction}
          onHoverIn={() => setLinkHovered(true)}
          onHoverOut={() => setLinkHovered(false)}
          accessibilityRole={project.url ? 'link' : 'button'}
          accessibilityLabel={`${project.linkLabel} — ${project.title}`}
          style={[styles.action, webPointer]}
        >
          <Text
            style={[
              styles.actionText,
              linkHovered && { textDecorationLine: 'underline' },
            ]}
          >
            {project.linkLabel}
          </Text>
          <Text style={styles.actionArrow}>→</Text>
        </Pressable>
      </Pressable>
    </View>
  );
}

export default function Projects() {
  const { scrollToSection } = useScroll();
  const { isMobile, isTablet, contentWidth } = useResponsive();
  const [filter, setFilter] = useState<ProjectFilter>('all');

  const columns = isMobile ? 1 : isTablet ? 2 : 3;
  const itemWidth = gridItemWidth(contentWidth, columns, 20);

  const counts = {
    all: projects.length,
    online: projects.filter((p) => p.status === 'online').length,
    private: projects.filter((p) => p.status === 'private').length,
    opensource: projects.filter((p) => p.status === 'opensource').length,
  };

  const filtered =
    filter === 'all' ? projects : projects.filter((p) => p.status === filter);

  return (
    <View style={styles.section}>
      <Container>
        <SectionHeader
          tag="Réalisations"
          title="Nos projets"
          subtitle={`${counts.all} projets — ${counts.online} en ligne, ${counts.private} privés et ${counts.opensource} open source / IA.`}
        />

        <View style={styles.filters}>
          {projectFilters.map((item) => {
            const active = filter === item.key;
            return (
              <Pressable
                key={item.key}
                onPress={() => setFilter(item.key)}
                accessibilityRole="button"
                accessibilityState={{ selected: active }}
                style={[styles.filterTab, active && styles.filterTabActive, webPointer]}
              >
                <Text style={[styles.filterLabel, active && styles.filterLabelActive]}>
                  {item.label} ({counts[item.key]})
                </Text>
              </Pressable>
            );
          })}
        </View>

        <View style={styles.grid}>
          {filtered.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              width={itemWidth}
              onDemoRequest={() => scrollToSection('contact')}
            />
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
  filters: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 22,
    marginBottom: 28,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  filterTab: {
    paddingBottom: 10,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  filterTabActive: {
    borderBottomColor: colors.accent,
  },
  filterLabel: {
    fontFamily: fontSans,
    fontSize: 14,
    fontWeight: '500',
    color: colors.textMuted,
  },
  filterLabelActive: {
    color: colors.text,
    fontWeight: '600',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 20,
    alignItems: 'stretch',
  },
  card: {
    borderRadius: 8,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    display: 'flex',
    flexDirection: 'column',
  },
  cardInner: {
    flex: 1,
    padding: 22,
    display: 'flex',
    flexDirection: 'column',
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  status: {
    fontFamily: fontSans,
    fontSize: 11.5,
    fontWeight: '700',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  year: {
    fontFamily: fontSans,
    fontSize: 12,
    color: colors.textMuted,
  },
  title: {
    fontFamily: fontSans,
    fontSize: 18.5,
    lineHeight: 25,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 4,
  },
  category: {
    fontFamily: fontSans,
    fontSize: 13.5,
    color: colors.textMuted,
    marginBottom: 12,
  },
  description: {
    fontFamily: fontSans,
    fontSize: 14.5,
    lineHeight: 23,
    color: colors.textSecondary,
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 7,
    marginTop: 16,
  },
  action: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 'auto',
    paddingTop: 18,
  },
  actionText: {
    fontFamily: fontSans,
    fontSize: 14,
    fontWeight: '600',
    color: colors.accent,
  },
  actionArrow: {
    fontFamily: fontSans,
    fontSize: 14,
    color: colors.accent,
  },
});
