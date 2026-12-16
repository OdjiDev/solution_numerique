import { useState, type ReactNode } from 'react';
import {
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { colors, fontSans, layout } from '../theme';
import { useResponsive } from '../responsive';

export function Container({
  children,
  style,
}: {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
}) {
  const { padding } = useResponsive();
  return (
    <View
      style={[
        {
          width: '100%',
          maxWidth: layout.maxWidth,
          alignSelf: 'center',
          paddingHorizontal: padding,
        },
        style,
      ]}
    >
      {children}
    </View>
  );
}

export function SectionHeader({
  tag,
  title,
  subtitle,
  align = 'left',
}: {
  tag: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
}) {
  const centered = align === 'center';
  return (
    <View style={[styles.sectionHeader, centered && styles.sectionHeaderCenter]}>
      <Text style={styles.sectionTag}>{tag}</Text>
      <Text
        style={[styles.sectionTitle, centered && { textAlign: 'center' }]}
        accessibilityRole="header"
      >
        {title}
      </Text>
      {subtitle ? (
        <Text style={[styles.sectionSubtitle, centered && { textAlign: 'center' }]}>
          {subtitle}
        </Text>
      ) : null}
    </View>
  );
}

type ActionButtonProps = {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary';
  style?: StyleProp<ViewStyle>;
  compact?: boolean;
  accessibilityRole?: 'button' | 'link';
  disabled?: boolean;
};

export function ActionButton({
  label,
  onPress,
  variant = 'primary',
  style,
  compact = false,
  accessibilityRole = 'button',
  disabled = false,
}: ActionButtonProps) {
  const [hovered, setHovered] = useState(false);
  const primary = variant === 'primary';

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      onHoverIn={() => setHovered(true)}
      onHoverOut={() => setHovered(false)}
      accessibilityRole={accessibilityRole}
      accessibilityLabel={label}
      accessibilityState={{ disabled }}
      style={({ pressed }) => [
        styles.btn,
        compact && styles.btnCompact,
        primary ? styles.btnPrimary : styles.btnSecondary,
        primary && hovered && !disabled && { backgroundColor: colors.accentHover },
        !primary && hovered && !disabled && { borderColor: colors.accent },
        pressed && !disabled && { opacity: 0.85 },
        disabled && { opacity: 0.6 },
        style,
      ]}
    >
      <Text
        style={[
          styles.btnText,
          primary ? styles.btnTextPrimary : styles.btnTextSecondary,
          !primary && hovered && { color: colors.accent },
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

export function Tag({ label }: { label: string }) {
  return (
    <View style={styles.tag}>
      <Text style={styles.tagText}>{label}</Text>
    </View>
  );
}

export const webPointer = Platform.select({
  web: { cursor: 'pointer' } as any,
  default: {},
});

export const styles = StyleSheet.create({
  sectionHeader: {
    maxWidth: 720,
    marginBottom: 40,
  },
  sectionHeaderCenter: {
    alignSelf: 'center',
    alignItems: 'center',
  },
  sectionTag: {
    fontFamily: fontSans,
    fontSize: 12,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    color: colors.accent,
    fontWeight: '600',
    marginBottom: 10,
  },
  sectionTitle: {
    fontFamily: fontSans,
    fontSize: 32,
    lineHeight: 40,
    fontWeight: '700',
    letterSpacing: -0.5,
    color: colors.text,
    marginBottom: 12,
  },
  sectionSubtitle: {
    fontFamily: fontSans,
    fontSize: 15.5,
    lineHeight: 26,
    color: colors.textSecondary,
  },
  btn: {
    borderRadius: 6,
    borderWidth: 1,
    borderColor: 'transparent',
    paddingVertical: 13,
    paddingHorizontal: 22,
    alignItems: 'center',
    justifyContent: 'center',
    ...webPointer,
  },
  btnCompact: {
    paddingVertical: 9,
    paddingHorizontal: 16,
  },
  btnPrimary: {
    backgroundColor: colors.accent,
    borderColor: colors.accent,
  },
  btnSecondary: {
    backgroundColor: colors.white,
    borderColor: colors.borderStrong,
  },
  btnText: {
    fontFamily: fontSans,
    fontSize: 14.5,
    fontWeight: '600',
  },
  btnTextPrimary: {
    color: colors.white,
  },
  btnTextSecondary: {
    color: colors.text,
  },
  tag: {
    paddingVertical: 4,
    paddingHorizontal: 9,
    borderRadius: 4,
    backgroundColor: colors.bgSoft,
    borderWidth: 1,
    borderColor: colors.border,
  },
  tagText: {
    fontFamily: fontSans,
    fontSize: 12,
    color: colors.textSecondary,
  },
});
