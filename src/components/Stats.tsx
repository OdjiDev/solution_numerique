import { StyleSheet, Text, View } from 'react-native';
import { colors, fontSans } from '../theme';
import { gridItemWidth, useResponsive } from '../responsive';
import { projects } from '../data/projects';
import { Container } from './ui';

export default function Stats() {
  const { isMobile, contentWidth } = useResponsive();
  const columns = isMobile ? 2 : 4;
  const itemWidth = gridItemWidth(contentWidth, columns, 16);
  const onlineCount = projects.filter((p) => p.status === 'online').length;

  const stats = [
    { value: `${onlineCount}`, label: 'Sites en ligne' },
    { value: `${projects.length}`, label: 'Projets réalisés' },
    { value: '100 %', label: 'Sur mesure' },
    { value: '4 h', label: 'Délai de réponse' },
  ];

  return (
    <View style={styles.wrapper}>
      <Container>
        <View style={[styles.grid, { rowGap: isMobile ? 24 : 16 }]}>
          {stats.map((stat) => (
            <View key={stat.label} style={[styles.stat, { width: itemWidth }]}>
              <Text style={styles.number}>{stat.value}</Text>
              <Text style={styles.label}>{stat.label}</Text>
            </View>
          ))}
        </View>
      </Container>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    paddingVertical: 40,
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: colors.border,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    columnGap: 16,
  },
  stat: {
    alignItems: 'flex-start',
  },
  number: {
    fontFamily: fontSans,
    fontSize: 32,
    lineHeight: 38,
    fontWeight: '700',
    color: colors.text,
    letterSpacing: -0.6,
    marginBottom: 4,
  },
  label: {
    fontFamily: fontSans,
    fontSize: 13.5,
    color: colors.textMuted,
  },
});
