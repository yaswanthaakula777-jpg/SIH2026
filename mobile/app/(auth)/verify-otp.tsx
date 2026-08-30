import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { authService } from '../../src/services';
import { useAuthStore } from '../../src/store/useAuthStore';
import { Button, Input, Card } from '../../src/components/Common';
import { COLORS } from '../../src/theme/colors';

export default function VerifyOtpScreen() {
  const { phone } = useLocalSearchParams<{ phone: string }>();
  const { login: storeLogin } = useAuthStore();

  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [countdown, setCountdown] = useState(30);
  const [attempts, setAttempts] = useState(0);

  useEffect(() => {
    if (countdown === 0) return;
    const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
    return () => clearTimeout(timer);
  }, [countdown]);

  const handleVerify = async () => {
    setError('');
    if (!otp || otp.length < 4) {
      setError('Please enter a 4-digit OTP');
      return;
    }

    if (attempts >= 3) {
      setError('Too many failed attempts. Try requesting a new OTP.');
      return;
    }

    setLoading(true);
    try {
      const res = await authService.verifyOtp(phone, otp);
      if (res.isNewUser) {
        router.push({
          pathname: '/(auth)/role-select',
          params: { phone },
        });
      } else if (res.user) {
        await storeLogin(res.user, res.token);
      }
    } catch (err: any) {
      setAttempts(attempts + 1);
      setError(err.message || 'OTP verification failed');
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setCountdown(30);
    setAttempts(0);
    setError('');
    try {
      await authService.requestOtp(phone);
    } catch (err: any) {
      setError('Failed to resend OTP');
    }
  };

  return (
    <View style={styles.container}>
      <Card style={styles.authCard}>
        <Text style={styles.title}>OTP Verification</Text>
        <Text style={styles.subtitle}>OTP sent to +91 {phone}</Text>

        <Input
          label="Enter 4-Digit OTP"
          value={otp}
          onChangeText={(val) => setOtp(val.replace(/[^0-9]/g, '').slice(0, 4))}
          placeholder="e.g. 1234"
          keyboardType="numeric"
          error={error}
        />

        <Text style={styles.demoHelper}>💡 Demo OTP: 1234</Text>

        <View style={styles.countdownRow}>
          {countdown > 0 ? (
            <Text style={styles.countdownText}>Resend OTP in {countdown}s</Text>
          ) : (
            <TouchableOpacity onPress={handleResend}>
              <Text style={styles.resendText}>Resend OTP</Text>
            </TouchableOpacity>
          )}
        </View>

        <Button
          title="Verify & Continue"
          onPress={handleVerify}
          loading={loading}
          style={styles.btn}
        />

        <TouchableOpacity onPress={() => router.replace('/(auth)/login')} style={{ marginTop: 16, alignItems: 'center' }}>
          <Text style={{ color: COLORS.primary, fontWeight: 'bold' }}>Change Phone Number</Text>
        </TouchableOpacity>
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.primaryDark,
    justifyContent: 'center',
    padding: 16,
  },
  authCard: {
    width: '100%',
    maxWidth: 400,
    alignSelf: 'center',
    backgroundColor: '#FFFFFF',
    padding: 24,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: COLORS.primaryDark,
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginBottom: 24,
    textAlign: 'center',
  },
  demoHelper: {
    fontSize: 12,
    color: COLORS.secondary,
    textAlign: 'center',
    fontWeight: 'bold',
    marginVertical: 4,
  },
  countdownRow: {
    alignItems: 'center',
    marginVertical: 12,
  },
  countdownText: {
    fontSize: 13,
    color: COLORS.textSecondary,
  },
  resendText: {
    fontSize: 13,
    color: COLORS.primary,
    fontWeight: 'bold',
  },
  btn: {
    marginTop: 8,
  },
});
