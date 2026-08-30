import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { authService } from '../../src/services';
import { Button, Input, Card } from '../../src/components/Common';
import { COLORS } from '../../src/theme/colors';

export default function LoginScreen() {
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRequestOtp = async () => {
    setError('');
    if (!phone || phone.length < 10) {
      setError('Please enter a valid 10-digit phone number');
      return;
    }

    setLoading(true);
    try {
      await authService.requestOtp(phone);
      router.push({
        pathname: '/(auth)/verify-otp',
        params: { phone },
      });
    } catch (err: any) {
      setError(err.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Card style={styles.authCard}>
        <Text style={styles.title}>Secure Login</Text>
        <Text style={styles.subtitle}>Enter your phone number to request a verification OTP</Text>

        <Input
          label="Phone Number"
          value={phone}
          onChangeText={(val) => setPhone(val.replace(/[^0-9]/g, '').slice(0, 10))}
          placeholder="e.g. 9876543210"
          keyboardType="phone-pad"
          error={error}
        />

        <Button
          title="Send OTP"
          onPress={handleRequestOtp}
          loading={loading}
          style={styles.btn}
        />

        <TouchableOpacityText onPress={() => router.replace('/')} label="Back to Home" />
      </Card>
    </View>
  );
}

function TouchableOpacityText({ onPress, label }: { onPress: () => void; label: string }) {
  return (
    <View style={{ alignItems: 'center', marginTop: 16 }}>
      <Text style={{ color: COLORS.primary, fontWeight: 'bold' }} onPress={onPress}>
        {label}
      </Text>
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
    lineHeight: 18,
  },
  btn: {
    marginTop: 8,
  },
});
