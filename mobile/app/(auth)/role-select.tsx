import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { Card } from '../../src/components/Common';
import { COLORS } from '../../src/theme/colors';

const ROLES = [
  { id: 'farmer', title: 'Farmer', icon: '🌾', description: 'Sell produce, join pooling groups, participate in auctions, and forecast demands' },
  { id: 'buyer', title: 'Buyer', icon: '🏢', description: 'Procure produce, create sourcing requirements, view smart recommendations, and track shipments' },
  { id: 'fpo', title: 'FPO Hub', icon: '👥', description: 'Manage members, collective storage inventory, pooled groups, and auction revenues' },
  { id: 'transporter', title: 'Transporter', icon: '🚚', description: 'Browse transport jobs, accept trips, optimize delivery routes, and log vehicle capacity' },
  { id: 'admin', title: 'System Admin', icon: '🛡️', description: 'Arbitrate disputes, activate users, manage orders, and analyze system transactions' },
];

export default function RoleSelectScreen() {
  const { phone } = useLocalSearchParams<{ phone: string }>();

  const handleSelectRole = (roleId: string) => {
    router.push({
      pathname: '/(auth)/profile-setup',
      params: { phone, role: roleId },
    });
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Select Workspace</Text>
        <Text style={styles.subtitle}>Choose your operational role inside FarmFresh</Text>

        {ROLES.map((role) => (
          <Card
            key={role.id}
            onPress={() => handleSelectRole(role.id)}
            style={styles.roleCard}
          >
            <View style={styles.roleHeader}>
              <Text style={styles.icon}>{role.icon}</Text>
              <Text style={styles.roleTitle}>{role.title}</Text>
            </View>
            <Text style={styles.roleDesc}>{role.description}</Text>
          </Card>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: COLORS.primaryDark,
    paddingVertical: 32,
    paddingHorizontal: 16,
    justifyContent: 'center',
  },
  content: {
    width: '100%',
    maxWidth: 420,
    alignSelf: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.primaryLight,
    textAlign: 'center',
    marginBottom: 24,
  },
  roleCard: {
    backgroundColor: '#FFFFFF',
    marginBottom: 12,
    padding: 16,
  },
  roleHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  icon: {
    fontSize: 24,
    marginRight: 10,
  },
  roleTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.primaryDark,
  },
  roleDesc: {
    fontSize: 12,
    color: COLORS.textSecondary,
    lineHeight: 16,
  },
});
