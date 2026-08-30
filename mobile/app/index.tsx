import React from 'react';
import { View, Text, StyleSheet, Image, useWindowDimensions } from 'react-native';
import { router } from 'expo-router';
import { useAuthStore } from '../src/store/useAuthStore';
import { Button } from '../src/components/Common';
import { COLORS } from '../src/theme/colors';

export default function LandingPage() {
  const { login } = useAuthStore();
  const { width } = useWindowDimensions();
  const isWeb = width > 768;

  const handleLaunchDemo = async () => {
    // Automatically login as Anand, the Buyer, for a seamless walkthrough of the optimization engine
    const demoUser = {
      phone: '8765432109',
      name: 'Hotel ABC (Anand)',
      role: 'buyer' as const,
      location: 'Indiranagar, Bengaluru',
    };
    await login(demoUser, 'mock-jwt-token-demo');
    router.replace('/(buyer)/dashboard');
  };

  return (
    <View style={styles.container}>
      <View style={[styles.cardContainer, isWeb && styles.webCard]}>
        {/* FarmFresh Emblem */}
        <View style={styles.emblemContainer}>
          <Text style={styles.emblemText}>🚜</Text>
        </View>

        <Text style={styles.title}>FarmFresh</Text>
        <Text style={styles.tagline}>Smart Agricultural Supply Chain Engine</Text>

        <View style={styles.infoBox}>
          <Text style={styles.infoText}>
            A buyer details their produce requirement. FarmFresh automatically calculates the most optimal match combining farmer listings, pools, transport routes, and shelf-life metrics.
          </Text>
        </View>

        <View style={styles.buttonContainer}>
          <Button
            title="🚀 Run SIH Demo Mode"
            onPress={handleLaunchDemo}
            variant="secondary"
            style={styles.demoBtn}
          />
          <Button
            title="Secure Phone Login"
            onPress={() => router.push('/(auth)/login')}
            variant="outline"
            style={styles.loginBtn}
          />
        </View>

        <Text style={styles.footerText}>
          Smart India Hackathon • Supports Web & Android
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.primaryDark,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  cardContainer: {
    width: '100%',
    maxWidth: 400,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 15,
    elevation: 8,
  },
  webCard: {
    maxWidth: 460,
    padding: 36,
  },
  emblemContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: COLORS.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  emblemText: {
    fontSize: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.primaryDark,
    marginBottom: 4,
  },
  tagline: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginBottom: 24,
  },
  infoBox: {
    backgroundColor: COLORS.background,
    borderRadius: 8,
    padding: 16,
    marginBottom: 32,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  infoText: {
    fontSize: 13,
    color: COLORS.text,
    lineHeight: 20,
    textAlign: 'center',
  },
  buttonContainer: {
    width: '100%',
    marginBottom: 24,
  },
  demoBtn: {
    height: 52,
    borderRadius: 26,
    marginBottom: 12,
  },
  loginBtn: {
    height: 50,
    borderRadius: 25,
  },
  footerText: {
    fontSize: 11,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
});
