import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ResponsiveLayout, Card, Button, Badge } from '../../src/components/Common';
import { COLORS } from '../../src/theme/colors';

const NAV_ITEMS = [
  { label: 'Dashboard', route: '/(admin)/dashboard', icon: '📊' },
  { label: 'Users', route: '/(admin)/users', icon: '👥' },
  { label: 'Orders', route: '/(admin)/orders', icon: '📦' },
  { label: 'Disputes', route: '/(admin)/disputes', icon: '⚖️' },
];

export default function AdminUsersScreen() {
  const [dbUsers, setDbUsers] = useState([
    { phone: '9876543210', name: 'Ravi Kumar', role: 'Farmer', location: 'Chikballapur', status: 'Active' },
    { phone: '8765432109', name: 'Hotel ABC (Anand)', role: 'Buyer', location: 'Bengaluru', status: 'Active' },
    { phone: '7654321098', name: 'FPO Samriddhi', role: 'FPO', location: 'Kolar', status: 'Active' },
    { phone: '6543210987', name: 'Rajesh Transports', role: 'Transporter', location: 'Bengaluru', status: 'Active' },
  ]);

  const toggleStatus = (phone: string) => {
    setDbUsers(
      dbUsers.map((u) =>
        u.phone === phone ? { ...u, status: u.status === 'Active' ? 'Suspended' : 'Active' } : u
      )
    );
  };

  return (
    <ResponsiveLayout role="admin" title="Platform Users" navItems={NAV_ITEMS}>
      <Text style={styles.title}>System Directory Accounts</Text>
      <Text style={styles.subtitle}>
        Inspect, verify, or suspend accounts inside the FarmFresh platform.
      </Text>

      {dbUsers.map((u) => (
        <Card key={u.phone} style={styles.userCard}>
          <View style={styles.row}>
            <View>
              <Text style={styles.nameText}>{u.name}</Text>
              <Text style={styles.subText}>
                {u.role} • Contact: {u.phone} • Base: {u.location}
              </Text>
            </View>
            <View style={{ alignItems: 'flex-end' }}>
              <Badge label={u.status} status={u.status === 'Active' ? 'success' : 'danger'} />
              <Button
                title={u.status === 'Active' ? 'Suspend' : 'Activate'}
                onPress={() => toggleStatus(u.phone)}
                variant="outline"
                style={styles.actionBtn}
              />
            </View>
          </View>
        </Card>
      ))}
    </ResponsiveLayout>
  );
}

const styles = StyleSheet.create({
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
  userCard: {
    backgroundColor: '#FFFFFF',
    padding: 14,
    marginBottom: 10,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  nameText: {
    fontSize: 15,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  subText: {
    fontSize: 11,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  actionBtn: {
    height: 28,
    paddingHorizontal: 8,
    marginTop: 6,
  },
});
