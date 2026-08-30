import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { router } from 'expo-router';
import { useAuthStore } from '../../src/store/useAuthStore';
import { changeAppLanguage } from '../../src/i18n';
import { ResponsiveLayout, Card, Button } from '../../src/components/Common';
import { COLORS } from '../../src/theme/colors';

const LANGUAGES = [
  { code: 'en', label: 'English' },
  { code: 'hi', label: 'हिन्दी (Hindi)' },
  { code: 'te', label: 'తెలుగు (Telugu)' },
  { code: 'ta', label: 'தமிழ் (Tamil)' },
  { code: 'kn', label: 'ಕನ್ನಡ (Kannada)' },
  { code: 'ml', label: 'മലയാളം (Malayalam)' },
  { code: 'mr', label: 'मराठी (Marathi)' },
  { code: 'bn', label: 'বাংলা (Bengali)' },
];

export default function LanguageScreen() {
  const { language, setLanguage } = useAuthStore();

  const handleLanguageSelect = async (code: string) => {
    await changeAppLanguage(code);
    await setLanguage(code);
    router.back();
  };

  return (
    <ResponsiveLayout title="Select Language">
      <Card style={styles.card}>
        <Text style={styles.title}>🌐 Choose Your Language</Text>
        <Text style={styles.subtitle}>Choose your preferred language for FarmFresh.</Text>

        <ScrollView style={{ maxHeight: 420 }}>
          {LANGUAGES.map((lang) => (
            <TouchableOpacity
              key={lang.code}
              style={[
                styles.langRow,
                language === lang.code ? { backgroundColor: COLORS.primaryLight } : null,
              ]}
              onPress={() => handleLanguageSelect(lang.code)}
            >
              <Text
                style={[
                  styles.langLabel,
                  language === lang.code ? { color: COLORS.primaryDark, fontWeight: 'bold' } : null,
                ]}
              >
                {lang.label}
              </Text>
              {language === lang.code ? <Text style={{ fontSize: 16 }}>✓</Text> : null}
            </TouchableOpacity>
          ))}
        </ScrollView>

        <Button
          title="Go Back"
          onPress={() => router.back()}
          variant="outline"
          style={{ marginTop: 16 }}
        />
      </Card>
    </ResponsiveLayout>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    maxWidth: 500,
    alignSelf: 'center',
    width: '100%',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.primaryDark,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginBottom: 16,
  },
  langRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 12,
    borderRadius: 8,
    marginBottom: 4,
    borderWidth: 0.5,
    borderColor: COLORS.border,
  },
  langLabel: {
    fontSize: 15,
    color: COLORS.text,
  },
});
