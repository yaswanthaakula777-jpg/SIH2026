import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { useDataStore } from '../../src/store/useDataStore';
import { ResponsiveLayout, NotificationCard, EmptyState, Button } from '../../src/components/Common';
import { COLORS } from '../../src/theme/colors';

export default function NotificationsScreen() {
  const { notifications, fetchNotifications, markNotificationRead } = useDataStore();

  useEffect(() => {
    fetchNotifications();
  }, []);

  const handleRead = async (id: string) => {
    await markNotificationRead(id);
  };

  return (
    <ResponsiveLayout title="Notifications Center">
      <View style={styles.headerRow}>
        <Text style={styles.title}>System Alerts & Logs</Text>
        <Button
          title="Go Back"
          onPress={() => router.back()}
          style={styles.backBtn}
          variant="outline"
        />
      </View>

      {notifications.length === 0 ? (
        <EmptyState
          title="All caught up!"
          message="You have no new alerts or pending shipping updates."
        />
      ) : (
        notifications.map((notif) => (
          <NotificationCard
            key={notif.id}
            notification={notif}
            onPress={() => handleRead(notif.id)}
          />
        ))
      )}
    </ResponsiveLayout>
  );
}

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  backBtn: {
    height: 34,
    paddingHorizontal: 12,
  },
});
