import { useState } from 'react';
import {
  Linking,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { colors, fontSans } from '../theme';
import { useResponsive } from '../responsive';
import { ActionButton, Container, SectionHeader, webPointer } from './ui';

const ACCESS_KEY = 'ded6f7b2-cdbf-4d72-9e54-e00eb12c99f8';

type Status = { type: 'success' | 'error'; message: string } | null;
type FieldName = 'name' | 'email' | 'subject_line' | 'message';

const INPUTS: {
  key: FieldName;
  placeholder: string;
  keyboardType?: 'email-address';
  multiline?: boolean;
  autoComplete?: 'name' | 'email';
}[] = [
  { key: 'name', placeholder: 'Votre nom', autoComplete: 'name' },
  { key: 'email', placeholder: 'Votre email', keyboardType: 'email-address', autoComplete: 'email' },
  { key: 'subject_line', placeholder: 'Sujet (ex : site pour mon école)' },
  { key: 'message', placeholder: 'Décrivez votre projet...', multiline: true },
];

function openHref(href: string, external = false) {
  if (Platform.OS === 'web') {
    if (typeof window === 'undefined') return;
    if (external) {
      window.open(href, '_blank', 'noopener,noreferrer');
    } else {
      window.location.href = href;
    }
    return;
  }
  Linking.openURL(href);
}

const CONTACTS: { label: string; href?: string; external?: boolean }[] = [
  { label: 'Bamako, Mali' },
  { label: '+223 77 91 51 03', href: 'tel:+22377915103' },
  {
    label: 'contact@numeriquesolution.com',
    href: 'mailto:contact@numeriquesolution.com',
  },
  { label: 'WhatsApp', href: 'https://wa.me/22377915103', external: true },
];

function InfoItem({ item }: { item: (typeof CONTACTS)[number] }) {
  const [hovered, setHovered] = useState(false);

  if (!item.href) {
    return (
      <View style={styles.infoItem}>
        <Text style={styles.infoText}>{item.label}</Text>
      </View>
    );
  }
  return (
    <Pressable
      onPress={() => openHref(item.href!, item.external)}
      onHoverIn={() => setHovered(true)}
      onHoverOut={() => setHovered(false)}
      accessibilityRole="link"
      accessibilityLabel={item.label}
      style={[styles.infoItem, webPointer]}
    >
      <Text style={[styles.infoText, hovered && { color: colors.accent }]}>{item.label}</Text>
    </Pressable>
  );
}

export default function Contact() {
  const { isMobile, isDesktop } = useResponsive();
  const [fields, setFields] = useState<Record<FieldName, string>>({
    name: '',
    email: '',
    subject_line: '',
    message: '',
  });
  const [focused, setFocused] = useState<FieldName | null>(null);
  const [status, setStatus] = useState<Status>(null);
  const [loading, setLoading] = useState(false);

  const updateField = (key: FieldName, value: string) => {
    setFields((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async () => {
    if (loading) return;
    if (!fields.name.trim() || !fields.email.trim() || !fields.message.trim()) {
      setStatus({
        type: 'error',
        message: 'Merci de remplir votre nom, votre email et votre message.',
      });
      return;
    }

    setLoading(true);
    setStatus(null);

    try {
      const formData = new FormData();
      formData.append('access_key', ACCESS_KEY);
      formData.append('subject', 'Nouveau message depuis numeriquesolution.com');
      formData.append('from_name', 'Site Solution Numérique');
      formData.append('name', fields.name);
      formData.append('email', fields.email);
      formData.append('subject_line', fields.subject_line);
      formData.append('message', fields.message);
      formData.append('botcheck', '');

      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' },
      });
      const data: any = await res.json();

      if (data && data.success) {
        setStatus({
          type: 'success',
          message: 'Merci, votre message a bien été envoyé. Nous vous répondons sous 24 h.',
        });
        setFields({ name: '', email: '', subject_line: '', message: '' });
      } else {
        throw new Error(data?.message || 'Erreur inconnue');
      }
    } catch (err) {
      console.error('Form error:', err);
      setStatus({
        type: 'error',
        message:
          "Erreur d'envoi. Contactez-nous directement à contact@numeriquesolution.com",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.section}>
      <Container>
        <View style={[styles.layout, !isDesktop && styles.layoutStack]}>
          <View style={[styles.intro, !isDesktop && { width: '100%' }]}>
            <SectionHeader
              tag="Contact"
              title="Un projet en tête ? Parlons-en."
              subtitle="Que vous soyez une école, une clinique, un commerce ou une entreprise, nous pouvons vous aider à digitaliser votre activité."
            />
            <View style={styles.infoBox}>
              {CONTACTS.map((item) => (
                <InfoItem key={item.label} item={item} />
              ))}
            </View>
          </View>

          <View style={styles.form}>
            <View style={[styles.row, isMobile && { flexDirection: 'column' }]}>
              {INPUTS.slice(0, 2).map((input) => (
                <View key={input.key} style={{ flex: 1, minWidth: 0 }}>
                  <TextInput
                    value={fields[input.key]}
                    onChangeText={(text) => updateField(input.key, text)}
                    placeholder={input.placeholder}
                    placeholderTextColor={colors.textMuted}
                    keyboardType={input.keyboardType ?? 'default'}
                    autoCapitalize={input.key === 'name' ? 'words' : 'none'}
                    autoCorrect={false}
                    autoComplete={input.autoComplete}
                    onFocus={() => setFocused(input.key)}
                    onBlur={() => setFocused(null)}
                    accessibilityLabel={input.placeholder}
                    style={[styles.input, focused === input.key && styles.inputFocused]}
                  />
                </View>
              ))}
            </View>

            {INPUTS.slice(2).map((input) => (
              <TextInput
                key={input.key}
                value={fields[input.key]}
                onChangeText={(text) => updateField(input.key, text)}
                placeholder={input.placeholder}
                placeholderTextColor={colors.textMuted}
                multiline={input.multiline}
                numberOfLines={input.multiline ? 5 : 1}
                textAlignVertical={input.multiline ? 'top' : 'center'}
                autoCapitalize="sentences"
                accessibilityLabel={input.placeholder}
                onFocus={() => setFocused(input.key)}
                onBlur={() => setFocused(null)}
                style={[
                  styles.input,
                  input.multiline && styles.textarea,
                  focused === input.key && styles.inputFocused,
                ]}
              />
            ))}

            <ActionButton
              label={loading ? 'Envoi en cours...' : 'Envoyer le message'}
              onPress={handleSubmit}
              disabled={loading}
              style={{ alignSelf: 'flex-start' }}
            />

            {status ? (
              <Text
                style={[
                  styles.status,
                  { color: status.type === 'success' ? colors.success : colors.danger },
                ]}
                accessibilityLiveRegion="polite"
              >
                {status.message}
              </Text>
            ) : null}
          </View>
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
  layout: {
    flexDirection: 'row',
    gap: 56,
    alignItems: 'flex-start',
  },
  layoutStack: {
    flexDirection: 'column',
    gap: 8,
  },
  intro: {
    width: 360,
    minWidth: 0,
  },
  infoBox: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  infoItem: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  infoText: {
    fontFamily: fontSans,
    fontSize: 14.5,
    color: colors.textSecondary,
  },
  form: {
    flex: 1,
    minWidth: 0,
    width: '100%',
    gap: 14,
    padding: 24,
    borderRadius: 8,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
  },
  row: {
    flexDirection: 'row',
    gap: 14,
  },
  input: {
    width: '100%',
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 6,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.borderStrong,
    color: colors.text,
    fontFamily: fontSans,
    fontSize: 15,
    ...(Platform.select({
      web: { outlineStyle: 'none' } as any,
      default: {},
    }) as any),
  },
  inputFocused: {
    borderColor: colors.accent,
  },
  textarea: {
    minHeight: 140,
    paddingTop: 12,
  },
  status: {
    fontFamily: fontSans,
    fontSize: 14,
    fontWeight: '500',
    lineHeight: 22,
  },
});
