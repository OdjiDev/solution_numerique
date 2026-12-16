import { Image, StyleSheet, Text, View } from 'react-native';
import { colors, fontSans } from '../theme';
import { useResponsive } from '../responsive';
import { Container } from './ui';

export default function Footer() {
  const year = new Date().getFullYear();
  const { isMobile } = useResponsive();
  return (
    <View style={styles.footer}>
      <Container>
        <View style={[styles.row, isMobile && styles.rowMobile]}>
          <View style={styles.brand}>
            <Image
              source={require('../../assets/logo-icon.png')}
              style={styles.logo}
              resizeMode="cover"
              accessibilityLabel="Logo Solution Numérique"
            />
            <Text style={styles.brandText}>Solution Numérique</Text>
          </View>
          <Text style={[styles.copy, isMobile && { textAlign: 'left' }]}>
            © {year} Solution Numérique · Bamako, Mali
          </Text>
        </View>
      </Container>
    </View>
  );
}

const styles = StyleSheet.create({
  footer: {
    paddingVertical: 28,
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 16,
  },
  rowMobile: {
    flexDirection: 'column',
    alignItems: 'flex-start',
  },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },
  logo: {
    width: 26,
    height: 26,
    borderRadius: 4,
  },
  brandText: {
    fontFamily: fontSans,
    fontSize: 15,
    fontWeight: '700',
    color: colors.text,
  },
  copy: {
    fontFamily: fontSans,
    fontSize: 13,
    color: colors.textMuted,
    textAlign: 'right',
  },
});
