import { useState } from 'react';
import {
  Image,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { colors, fontSans, layout } from '../theme';
import { useResponsive } from '../responsive';
import { useScroll } from '../ScrollContext';
import { ActionButton, Container, webPointer } from './ui';

const NAV_ITEMS = [
  { id: 'services', label: 'Services' },
  { id: 'projets', label: 'Projets' },
  { id: 'apropos', label: 'À propos' },
  { id: 'temoignages', label: 'Témoignages' },
  { id: 'processus', label: 'Processus' },
];

function NavLink({ label, onPress }: { label: string; onPress: () => void }) {
  const [hovered, setHovered] = useState(false);
  return (
    <Pressable
      onPress={onPress}
      onHoverIn={() => setHovered(true)}
      onHoverOut={() => setHovered(false)}
      accessibilityRole="link"
      accessibilityLabel={label}
      style={webPointer}
    >
      <Text style={[styles.navLink, hovered && { color: colors.accent }]}>{label}</Text>
    </Pressable>
  );
}

export default function Navbar() {
  const { scrollToSection } = useScroll();
  const { isMobile } = useResponsive();
  const [menuOpen, setMenuOpen] = useState(false);

  const go = (id: string) => {
    setMenuOpen(false);
    scrollToSection(id);
  };

  return (
    <View style={styles.navbar}>
      <Container>
        <View style={styles.navRow}>
          <Pressable
            onPress={() => go('top')}
            accessibilityRole="link"
            accessibilityLabel="Solution Numérique - Accueil"
            style={[styles.logo, webPointer]}
          >
            <Image
              source={require('../../assets/logo-icon.png')}
              style={styles.logoImg}
              resizeMode="cover"
            />
            <Text style={styles.logoText}>Solution Numérique</Text>
          </Pressable>

          {!isMobile ? (
            <View style={styles.desktopNav}>
              <View style={styles.navLinks}>
                {NAV_ITEMS.map((item) => (
                  <NavLink
                    key={item.id}
                    label={item.label}
                    onPress={() => go(item.id)}
                  />
                ))}
              </View>
              <ActionButton
                label="Nous contacter"
                onPress={() => go('contact')}
                compact
              />
            </View>
          ) : (
            <Pressable
              onPress={() => setMenuOpen((o) => !o)}
              accessibilityRole="button"
              accessibilityLabel={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              accessibilityState={{ expanded: menuOpen }}
              style={[styles.menuBtn, webPointer]}
            >
              <Text style={styles.menuBtnText}>{menuOpen ? 'Fermer' : 'Menu'}</Text>
            </Pressable>
          )}
        </View>
      </Container>

      {isMobile && menuOpen ? (
        <View style={styles.mobilePanel}>
          <Container>
            <View style={styles.mobileLinks}>
              {NAV_ITEMS.map((item) => (
                <Pressable
                  key={item.id}
                  onPress={() => go(item.id)}
                  accessibilityRole="link"
                  style={styles.mobileLink}
                >
                  <Text style={styles.mobileLinkText}>{item.label}</Text>
                </Pressable>
              ))}
              <ActionButton
                label="Nous contacter"
                onPress={() => go('contact')}
                style={{ marginTop: 12 }}
              />
            </View>
          </Container>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  navbar: {
    ...(Platform.select({
      web: {
        position: 'fixed',
      } as any,
      default: {
        position: 'absolute',
      },
    }) as any),
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
    paddingVertical: 12,
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  navRow: {
    height: layout.navHeight - 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  logo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  logoImg: {
    width: 32,
    height: 32,
    borderRadius: 5,
  },
  logoText: {
    fontFamily: fontSans,
    fontSize: 17,
    fontWeight: '700',
    color: colors.text,
    letterSpacing: -0.2,
  },
  desktopNav: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 28,
  },
  navLinks: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 24,
  },
  navLink: {
    fontFamily: fontSans,
    fontSize: 14.5,
    fontWeight: '500',
    color: colors.textSecondary,
  },
  menuBtn: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: colors.borderStrong,
    backgroundColor: colors.white,
  },
  menuBtnText: {
    fontFamily: fontSans,
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
  },
  mobilePanel: {
    position: 'absolute',
    top: '100%',
    left: 0,
    right: 0,
    paddingTop: 8,
    paddingBottom: 20,
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  mobileLinks: {
    gap: 0,
  },
  mobileLink: {
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  mobileLinkText: {
    fontFamily: fontSans,
    fontSize: 15.5,
    fontWeight: '500',
    color: colors.text,
  },
});
