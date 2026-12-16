import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  type ReactNode,
} from 'react';
import { Platform, ScrollView, View, type LayoutChangeEvent } from 'react-native';
import { colors } from './theme';

type ScrollContextValue = {
  scrollToSection: (id: string) => void;
  registerSection: (id: string, y: number) => void;
  isWeb: boolean;
};

const ScrollContext = createContext<ScrollContextValue>({
  scrollToSection: () => {},
  registerSection: () => {},
  isWeb: Platform.OS === 'web',
});

const NAV_OFFSET = 72;

export function ScrollProvider({ children }: { children: ReactNode }) {
  const positions = useRef<Record<string, number>>({});
  const scrollRef = useRef<any>(null);
  const isWeb = Platform.OS === 'web';

  const registerSection = useCallback((id: string, y: number) => {
    positions.current[id] = y;
  }, []);

  const scrollToSection = useCallback(
    (id: string) => {
      if (Platform.OS === 'web') {
        if (typeof document === 'undefined') return;
        if (id === 'top') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }
        const el = document.getElementById(id);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY - NAV_OFFSET;
          window.scrollTo({ top: Math.max(top, 0), behavior: 'smooth' });
        }
        return;
      }
      if (id === 'top') {
        scrollRef.current?.scrollTo({ y: 0, animated: true });
        return;
      }
      const y = positions.current[id];
      if (typeof y === 'number') {
        scrollRef.current?.scrollTo({ y: Math.max(y - NAV_OFFSET, 0), animated: true });
      }
    },
    [],
  );

  const value = useMemo(
    () => ({ scrollToSection, registerSection, isWeb }),
    [scrollToSection, registerSection, isWeb],
  );

  if (isWeb) {
    return (
      <ScrollContext.Provider value={value}>
        <View style={{ flex: 1 }}>{children}</View>
      </ScrollContext.Provider>
    );
  }

  return (
    <ScrollContext.Provider value={value}>
      <ScrollView
        ref={scrollRef}
        style={{ flex: 1, backgroundColor: colors.bg }}
        scrollEventThrottle={16}
      >
        {children}
      </ScrollView>
    </ScrollContext.Provider>
  );
}

export function useScroll() {
  return useContext(ScrollContext);
}

type SectionProps = {
  id: string;
  children: ReactNode;
  style?: any;
};

/** Bloc de page ancrable : id DOM sur le web, mesure de position sur mobile natif. */
export function AnchorSection({ id, children, style }: SectionProps) {
  const { registerSection } = useScroll();
  const onLayout = useCallback(
    (e: LayoutChangeEvent) => {
      registerSection(id, e.nativeEvent.layout.y);
    },
    [id, registerSection],
  );

  return (
    <View nativeID={id} onLayout={onLayout} style={style}>
      {children}
    </View>
  );
}
