import { useWindowDimensions } from 'react-native';

export function useResponsive() {
  const dims = useWindowDimensions();
  const width = Math.max(dims.width || 1280, 320);
  const height = dims.height || 800;
  const isMobile = width < 768;
  const isTablet = width >= 768 && width < 1024;
  const isDesktop = width >= 1024;
  const isSmall = width < 480;
  const padding = isSmall ? 16 : 24;
  const contentWidth = Math.min(width, 1200) - padding * 2;
  const heightValue = height;

  return { width, height: heightValue, isMobile, isTablet, isDesktop, isSmall, padding, contentWidth };
}

/** Largeur d'une carte dans une grille de N colonnes (gap en px). */
export function gridItemWidth(contentWidth: number, columns: number, gap = 24) {
  return Math.floor((contentWidth - gap * (columns - 1)) / columns);
}
