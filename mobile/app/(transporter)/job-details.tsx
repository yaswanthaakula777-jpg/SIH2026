import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { useDataStore } from '../../src/store/useDataStore';
import {
  ResponsiveLayout,
  Card,
  Button,
  RouteCard,
  LoadingSpinner,
} from '../../src/components/Common';
import { COLORS } from '../../src/theme/colors';

const NAV_ITEMS = [
  { label: 'Dashboard', route: '/(transporter)/dashboard', icon: '📊' },
  { label: 'Available Jobs', route: '/(transporter)/available-jobs', icon: '🚚' },
  { label: 'Active Trip', route: '/(transporter)/active-trip', icon: '📍' },
  { label: 'Vehicle', route: '/(transporter)/vehicle', icon: '⚙️' },
];

export default function JobDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { jobs, acceptJob } = useDataStore();
  const [job, setJob] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const found = jobs.find((j) => j.id === id);
    if (found) setJob(found);
  }, [id, jobs]);

  const handleAccept = async () => {
    setLoading(true);
    await acceptJob(id!);
    setLoading(false);
    router.replace('/(transporter)/active-trip');
  };

  if (!job) {
    return <LoadingSpinner text="Fetching job details..." />;
  }

  return (
    <ResponsiveLayout role="transporter" title={`Job #${job.id}`} navItems={NAV_ITEMS}>
      <Card style={styles.card}>
        <View style={styles.header}>
          <Text style={styles.title}>Transit Job Summary</Text>
          <Text style={styles.earnings}>Payout: ₹{job.earnings.toLocaleString()}</Text>
        </View>

        <RouteCard
          route={{
            pickups: job.pickups,
            destination: job.destination,
            distance: job.distance,
            duration: job.duration,
            capacity: job.capacity,
            utilization: job.utilization,
          }}
        />

        <View style={styles.divider} />

        <Text style={styles.sectionTitle}>Cargo Compliance Requisites</Text>
        <Text style={styles.reqText}>• Vehicle capacity: Must sustain {Math.round(job.capacity * (job.utilization / 100))} kg cargo weight</Text>
        <Text style={styles.reqText}>• Cold-chain telemetry: Tomatoes must maintain 10°C - 15°C storage range</Text>
        <Text style={styles.reqText}>• Sourcing deadline: Expected drop-off in {job.duration}</Text>

        <Button
          title="Accept Sourcing Job & Start Route"
          onPress={handleAccept}
          loading={loading}
          variant="secondary"
          style={{ marginTop: 20 }}
        />
        <Button
          title="Back to Available Jobs"
          onPress={() => router.back()}
          variant="outline"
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
    maxWidth: 600,
    alignSelf: 'center',
    width: '100%',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    paddingBottom: 8,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.primaryDark,
  },
  earnings: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.success,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 14,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.primaryDark,
    marginBottom: 8,
  },
  reqText: {
    fontSize: 12,
    color: COLORS.text,
    marginBottom: 4,
  },
});
