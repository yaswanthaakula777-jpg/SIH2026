import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useDataStore } from '../../src/store/useDataStore';
import {
  ResponsiveLayout,
  Card,
  Button,
  EmptyState,
  LoadingSpinner,
  Badge,
} from '../../src/components/Common';
import { COLORS } from '../../src/theme/colors';

const NAV_ITEMS = [
  { label: 'Dashboard', route: '/(transporter)/dashboard', icon: '📊' },
  { label: 'Available Jobs', route: '/(transporter)/available-jobs', icon: '🚚' },
  { label: 'Active Trip', route: '/(transporter)/active-trip', icon: '📍' },
  { label: 'Vehicle', route: '/(transporter)/vehicle', icon: '⚙️' },
];

export default function ActiveTripScreen() {
  const { jobs, fetchJobs, updateCheckpoint } = useDataStore();
  const [activeJob, setActiveJob] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchJobs();
  }, []);

  useEffect(() => {
    const active = jobs.find((j) => j.status === 'active');
    setActiveJob(active || null);
  }, [jobs]);

  const handleCheckpoint = async (stopIdx: number, status: 'Arrived' | 'Loaded' | 'Delivered') => {
    setLoading(true);
    await updateCheckpoint(activeJob.id, stopIdx, status);
    setLoading(false);
  };

  if (!activeJob) {
    return (
      <ResponsiveLayout role="transporter" title="Active Trip" navItems={NAV_ITEMS}>
        <EmptyState
          title="No active trips"
          message="Go to Available Jobs to claim an optimized shipping route."
        />
      </ResponsiveLayout>
    );
  }

  return (
    <ResponsiveLayout role="transporter" title={`Trip #${activeJob.id}`} navItems={NAV_ITEMS}>
      {loading && <LoadingSpinner text="Logging telemetry status..." />}

      <Card style={styles.card}>
        <Text style={styles.tripTitle}>🚛 Sourcing Route Checkpoints</Text>

        <View style={styles.timelineContainer}>
          {activeJob.pickups.map((p: any, idx: number) => {
            const isPending = p.status === 'Pending';
            const isArrived = p.status === 'Arrived';
            const isLoaded = p.status === 'Loaded';

            return (
              <View key={idx} style={styles.stopItem}>
                <View style={styles.leftCol}>
                  <View style={[styles.dot, isLoaded ? { backgroundColor: COLORS.success } : isArrived ? { backgroundColor: COLORS.secondary } : null]} />
                  {idx < activeJob.pickups.length && <View style={styles.line} />}
                </View>
                <View style={styles.rightCol}>
                  <Text style={styles.stopName}>Stop {idx + 1}: Farm {p.name}</Text>
                  <Text style={styles.stopQty}>Cargo Weight: {p.quantity} kg • Status: {p.status}</Text>

                  {isPending && (
                    <Button
                      title="Arrived at Pickup Location"
                      onPress={() => handleCheckpoint(idx, 'Arrived')}
                      style={styles.actionBtn}
                    />
                  )}
                  {isArrived && (
                    <Button
                      title="Confirm Loaded cargo"
                      onPress={() => handleCheckpoint(idx, 'Loaded')}
                      variant="secondary"
                      style={styles.actionBtn}
                    />
                  )}
                  {isLoaded && (
                    <View style={styles.completeBox}>
                      <Text style={styles.completeText}>✓ Loaded & Verified</Text>
                    </View>
                  )}
                </View>
              </View>
            );
          })}

          {/* Final Buyer drop-off checkpoint */}
          <View style={styles.stopItem}>
            <View style={styles.leftCol}>
              <View style={[styles.dot, activeJob.status === 'delivered' ? { backgroundColor: COLORS.success } : null]} />
            </View>
            <View style={styles.rightCol}>
              <Text style={styles.stopName}>Final Stop: {activeJob.buyerName} facility</Text>
              <Text style={styles.stopQty}>Drop-off Location: {activeJob.destination}</Text>

              {activeJob.pickups.every((p: any) => p.status === 'Loaded') && activeJob.status !== 'delivered' && (
                <Button
                  title="Confirm Cargo Delivery Completed"
                  onPress={() => handleCheckpoint(activeJob.pickups.length, 'Delivered')}
                  variant="secondary"
                  style={[styles.actionBtn, { backgroundColor: COLORS.success }]}
                />
              )}

              {activeJob.status === 'delivered' && (
                <View style={styles.completeBox}>
                  <Text style={styles.completeText}>✓ Delivery Completed & Invoiced</Text>
                </View>
              )}
            </View>
          </View>
        </View>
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
  tripTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.primaryDark,
    marginBottom: 20,
  },
  timelineContainer: {
    paddingHorizontal: 8,
  },
  stopItem: {
    flexDirection: 'row',
    minHeight: 100,
  },
  leftCol: {
    alignItems: 'center',
    marginRight: 16,
    width: 20,
  },
  dot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: COLORS.border,
  },
  line: {
    width: 2,
    flex: 1,
    backgroundColor: COLORS.border,
    marginVertical: 4,
  },
  rightCol: {
    flex: 1,
  },
  stopName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  stopQty: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 2,
    marginBottom: 8,
  },
  actionBtn: {
    height: 36,
    marginVertical: 4,
  },
  completeBox: {
    backgroundColor: COLORS.successLight,
    padding: 6,
    borderRadius: 4,
    alignSelf: 'flex-start',
  },
  completeText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: COLORS.success,
  },
});
