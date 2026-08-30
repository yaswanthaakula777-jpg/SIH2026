import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { useAuthStore } from '../../src/store/useAuthStore';
import { useDataStore } from '../../src/store/useDataStore';
import { analyticsService } from '../../src/services';
import {
  ResponsiveLayout,
  StatCard,
  Card,
  Button,
  LoadingSpinner,
} from '../../src/components/Common';
import { COLORS } from '../../src/theme/colors';

const NAV_ITEMS = [
  { label: 'Dashboard', route: '/(transporter)/dashboard', icon: '📊' },
  { label: 'Available Jobs', route: '/(transporter)/available-jobs', icon: '🚚' },
  { label: 'Active Trip', route: '/(transporter)/active-trip', icon: '📍' },
  { label: 'Vehicle', route: '/(transporter)/vehicle', icon: '⚙️' },
];

export default function TransporterDashboard() {
  const { user } = useAuthStore();
  const { jobs, fetchJobs } = useDataStore();
  const [stats, setStats] = useState({ availableJobs: 0, earnings: 18400 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadDriver() {
      setLoading(true);
      await fetchJobs();
      const res = await analyticsService.getRoleStats('transporter', user?.name || '');
      setStats(res as any);
      setLoading(false);
    }
    loadDriver();
  }, [user]);

  if (loading) {
    return <LoadingSpinner text="Loading driver dashboard..." />;
  }

  const activeJob = jobs.find((j) => j.status === 'active');

  return (
    <ResponsiveLayout role="transporter" title={`Namaste, ${user?.name || 'Driver'}`} navItems={NAV_ITEMS}>
      {/* Stats */}
      <View style={styles.metricsRow}>
        <StatCard label="Available Sourcing Jobs" value={stats.availableJobs} />
        <StatCard label="Monthly Revenue" value={`₹${stats.earnings.toLocaleString()}`} />
      </View>

      {activeJob ? (
        <Card style={styles.activeJobCard}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardHeaderLabel}>ACTIVE ROUTE TRIP</Text>
            <View style={styles.liveBadge}>
              <Text style={styles.liveText}>ONGOING</Text>
            </View>
          </View>
          <Text style={styles.activeJobTitle}>
            Optimize route: {activeJob.pickups.length} Pickups → {activeJob.destination}
          </Text>
          <Text style={styles.activeJobDesc}>
            Current Capacity Utilized: {activeJob.utilization}% ({Math.round(activeJob.capacity * (activeJob.utilization / 100))} kg)
          </Text>
          <Button
            title="Update Live Transit Status"
            onPress={() => router.push('/(transporter)/active-trip')}
            variant="secondary"
            style={{ marginTop: 12 }}
          />
        </Card>
      ) : (
        <Card style={styles.card}>
          <Text style={styles.cardTitle}>No active trip currently</Text>
          <Text style={styles.cardDesc}>
            Browse available shipping jobs matches created by buyer pools in your pickup sector.
          </Text>
          <Button
            title="Browse Available Sourcing Jobs"
            onPress={() => router.push('/(transporter)/available-jobs')}
            style={{ marginTop: 12 }}
          />
        </Card>
      )}

      {/* Vehicle Config shortcut */}
      <Card
        style={{ marginTop: 8 }}
        onPress={() => router.push('/(transporter)/vehicle')}
      >
        <View style={styles.spoilageRow}>
          <View>
            <Text style={styles.spoilageTitle}>🚛 Cold Chamber & capacity limits</Text>
            <Text style={styles.spoilageSubtitle}>
              Update vehicle documents, capacity size, and thermal control settings.
            </Text>
          </View>
          <Text style={styles.arrow}>→</Text>
        </View>
      </Card>
    </ResponsiveLayout>
  );
}

const styles = StyleSheet.create({
  metricsRow: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    marginBottom: 12,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  cardDesc: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 4,
  },
  activeJobCard: {
    borderLeftWidth: 6,
    borderLeftColor: COLORS.info,
    backgroundColor: '#FFFFFF',
    padding: 16,
    marginBottom: 12,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  cardHeaderLabel: {
    fontSize: 10,
    color: COLORS.textSecondary,
    fontWeight: 'bold',
  },
  liveBadge: {
    backgroundColor: COLORS.infoLight,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  liveText: {
    fontSize: 9,
    fontWeight: 'bold',
    color: COLORS.info,
  },
  activeJobTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  activeJobDesc: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 4,
  },
  spoilageRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  spoilageTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  spoilageSubtitle: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  arrow: {
    fontSize: 18,
    color: COLORS.primary,
    fontWeight: 'bold',
  },
});
