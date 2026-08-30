import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { useDataStore } from '../../src/store/useDataStore';
import {
  ResponsiveLayout,
  Card,
  Button,
  EmptyState,
} from '../../src/components/Common';
import { COLORS } from '../../src/theme/colors';

const NAV_ITEMS = [
  { label: 'Dashboard', route: '/(transporter)/dashboard', icon: '📊' },
  { label: 'Available Jobs', route: '/(transporter)/available-jobs', icon: '🚚' },
  { label: 'Active Trip', route: '/(transporter)/active-trip', icon: '📍' },
  { label: 'Vehicle', route: '/(transporter)/vehicle', icon: '⚙️' },
];

export default function AvailableJobsScreen() {
  const { jobs, fetchJobs } = useDataStore();

  useEffect(() => {
    fetchJobs();
  }, []);

  const available = jobs.filter((j) => j.status === 'available');

  return (
    <ResponsiveLayout role="transporter" title="Available Jobs" navItems={NAV_ITEMS}>
      <Text style={styles.title}>Optimized Shipping Shipments</Text>
      <Text style={styles.subtitle}>
        Accept optimized multi-pickup routes matching your vehicle capacity.
      </Text>

      {available.length === 0 ? (
        <EmptyState
          title="No available shipping jobs"
          message="No buyer dispatch plans are waiting for transport at this moment. Check back soon."
        />
      ) : (
        available.map((job) => (
          <Card key={job.id} style={styles.jobCard}>
            <View style={styles.header}>
              <Text style={styles.jobTitle}>Job #{job.id} • {job.pickups.length} Pickups</Text>
              <Text style={styles.earnings}>₹{job.earnings.toLocaleString()}</Text>
            </View>
            <View style={styles.details}>
              <Text style={styles.detailText}>🏢 Sourcing Buyer: {job.buyerName}</Text>
              <Text style={styles.detailText}>📍 Destination: {job.destination}</Text>
              <Text style={styles.detailText}>⏱️ Est. Travel: {job.distance} km (~{job.duration})</Text>
              <Text style={styles.detailText}>📦 Weight Cargo: {Math.round(job.capacity * (job.utilization / 100))} kg ({job.utilization}% load)</Text>
            </View>
            <Button
              title="Inspect Sourcing Route Details"
              onPress={() => router.push({
                pathname: '/(transporter)/job-details',
                params: { id: job.id }
              })}
              variant="secondary"
              style={{ marginTop: 8, height: 38 }}
            />
          </Card>
        ))
      )}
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
  jobCard: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    marginBottom: 12,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  jobTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  earnings: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.success,
  },
  details: {
    marginBottom: 8,
  },
  detailText: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginBottom: 3,
  },
});
