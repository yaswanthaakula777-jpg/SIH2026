import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { useAuthStore } from '../../src/store/useAuthStore';
import { ResponsiveLayout, Card, Button } from '../../src/components/Common';
import { COLORS } from '../../src/theme/colors';

export default function SettingsScreen() {
  const { user, logout } = useAuthStore();

  const handleLogout = async () => {
    await logout();
    router.replace('/');
  };

  return (
    <ResponsiveLayout title="Settings Profile">
      <Card style={styles.card}>
        <View style={styles.avatarRow}>
          <View style={styles.avatar}>
            <Text style={{ fontSize: 32 }}>👤</Text>
          </View>
          <View>
            <Text style={styles.name}>{user?.name || 'FarmFresh User'}</Text>
            <Text style={styles.subText}>{user?.role?.toUpperCase()} ACCOUNT</Text>
          </View>
        </View>

        <View style={styles.divider} />

        <Text style={styles.label}>Register Phone Number</Text>
        <Text style={styles.val}>+91 {user?.phone || 'N/A'}</Text>

        <Text style={styles.label}>Base Location</Text>
        <Text style={styles.val}>{user?.location || 'N/A'}</Text>

        <View style={styles.divider} />

        <Button
          title="🌐 Change Application Language"
          onPress={() => router.push('/common/language')}
          variant="outline"
          style={styles.actionBtn}
        />

        <Button
          title="🚪 Sign Out"
          onPress={handleLogout}
          variant="danger"
          style={[styles.actionBtn, { marginTop: 12 }]}
        />

        <Button
          title="Go Back"
          onPress={() => router.back()}
          variant="text"
          style={{ marginTop: 8 }}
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
  avatarRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  subText: {
    fontSize: 11,
    color: COLORS.textSecondary,
    fontWeight: '600',
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 14,
  },
  label: {
    fontSize: 11,
    color: COLORS.textSecondary,
    marginBottom: 2,
    fontWeight: '600',
  },
  val: {
    fontSize: 14,
    color: COLORS.text,
    marginBottom: 12,
    fontWeight: '500',
  },
  actionBtn: {
    height: 46,
  },
});
