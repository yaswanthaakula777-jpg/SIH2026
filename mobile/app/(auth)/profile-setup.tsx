import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { authService } from '../../src/services';
import { useAuthStore } from '../../src/store/useAuthStore';
import { Button, Input, Card } from '../../src/components/Common';
import { COLORS } from '../../src/theme/colors';

export default function ProfileSetupScreen() {
  const { phone, role } = useLocalSearchParams<{ phone: string; role: string }>();
  const { login: storeLogin } = useAuthStore();

  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [extraField, setExtraField] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const getExtraLabel = () => {
    switch (role) {
      case 'farmer':
        return 'Farm Size (e.g., 5 acres)';
      case 'buyer':
        return 'Business Type (e.g., Hotel, Wholesale)';
      case 'fpo':
        return 'Initial Member Count';
      case 'transporter':
        return 'Vehicle Details (e.g., Tata Ace - 2.5 Tons)';
      default:
        return 'Additional Information';
    }
  };

  const handleRegister = async () => {
    setError('');
    if (!name || !location) {
      setError('Please fill in Name and Location');
      return;
    }

    setLoading(true);
    try {
      const details: any = {};
      if (role === 'farmer') details.farmSize = extraField;
      if (role === 'buyer') details.businessType = extraField;
      if (role === 'fpo') details.membersCount = parseInt(extraField) || 10;
      if (role === 'transporter') details.vehicleType = extraField;

      const profile = { name, role: role!, location, details };
      const res = await authService.registerProfile(phone, profile);

      await storeLogin(res.user, 'mock-jwt-token-new');
    } catch (err: any) {
      setError(err.message || 'Profile setup failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Card style={styles.authCard}>
        <Text style={styles.title}>Register Profile</Text>
        <Text style={styles.subtitle}>
          Setup details for your {role?.toUpperCase()} account
        </Text>

        <Input
          label="Full Name / Organization Name"
          value={name}
          onChangeText={setName}
          placeholder="e.g. Ravi Kumar"
          error={error && !name ? 'Required' : undefined}
        />

        <Input
          label="Base Operating Location"
          value={location}
          onChangeText={setLocation}
          placeholder="e.g. Chikballapur, Karnataka"
          error={error && !location ? 'Required' : undefined}
        />

        <Input
          label={getExtraLabel()}
          value={extraField}
          onChangeText={setExtraField}
          placeholder="Optional info"
        />

        <Button
          title="Complete Setup"
          onPress={handleRegister}
          loading={loading}
          style={styles.btn}
        />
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
  btn: {
    marginTop: 8,
  },
});
