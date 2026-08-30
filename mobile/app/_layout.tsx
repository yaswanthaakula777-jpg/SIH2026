import React, { useEffect } from 'react';
import { Stack, router, useSegments } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { View, ActivityIndicator } from 'react-native';
import { useAuthStore } from '../src/store/useAuthStore';
import { useDataStore } from '../src/store/useDataStore';
import '../src/i18n'; // Load i18n configs
import { COLORS } from '../src/theme/colors';

export default function RootLayout() {
  const { isAuthenticated, role, loading, restoreSession } = useAuthStore();
  const { fetchNotifications } = useDataStore();
  const segments = useSegments();

  // Restore user session on launch
  useEffect(() => {
    restoreSession();
  }, []);

  // Poll for notifications in the background
  useEffect(() => {
    if (isAuthenticated) {
      fetchNotifications();
      const interval = setInterval(fetchNotifications, 10000);
      return () => clearInterval(interval);
    }
  }, [isAuthenticated]);

  // Auth Routing Guard
  useEffect(() => {
    if (loading) return;

    const inAuthGroup = segments[0] === '(auth)';
    const inFarmerGroup = segments[0] === '(farmer)';
    const inBuyerGroup = segments[0] === '(buyer)';
    const inFpoGroup = segments[0] === '(fpo)';
    const inTransporterGroup = segments[0] === '(transporter)';
    const inAdminGroup = segments[0] === '(admin)';

    if (!isAuthenticated) {
      // If not logged in and not in login screens, redirect to Landing
      const onLanding = segments.length === 0 || (segments[0] === 'index' && segments.length === 1);
      if (!inAuthGroup && !onLanding) {
        router.replace('/');
      }
    } else {
      // If logged in, send them to their dashboard if they try to access landing/auth
      const onLanding = segments.length === 0 || segments[0] === 'index';
      if (inAuthGroup || onLanding) {
        if (role === 'farmer') router.replace('/(farmer)/dashboard');
        else if (role === 'buyer') router.replace('/(buyer)/dashboard');
        else if (role === 'fpo') router.replace('/(fpo)/dashboard');
        else if (role === 'transporter') router.replace('/(transporter)/dashboard');
        else if (role === 'admin') router.replace('/(admin)/dashboard');
      }
    }
  }, [isAuthenticated, role, loading, segments]);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: COLORS.background }}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  return (
    <>
      <StatusBar style="light" backgroundColor={COLORS.primaryDark} />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="(auth)" />
        <Stack.Screen name="(farmer)" />
        <Stack.Screen name="(buyer)" />
        <Stack.Screen name="(fpo)" />
        <Stack.Screen name="(transporter)" />
        <Stack.Screen name="(admin)" />
      </Stack>
    </>
  );
}
