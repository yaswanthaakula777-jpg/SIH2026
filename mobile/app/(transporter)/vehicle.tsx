import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useAuthStore } from '../../src/store/useAuthStore';
import { ResponsiveLayout, Card, Input, Button, Select } from '../../src/components/Common';
import { COLORS } from '../../src/theme/colors';

const NAV_ITEMS = [
  { label: 'Dashboard', route: '/(transporter)/dashboard', icon: '📊' },
  { label: 'Available Jobs', route: '/(transporter)/available-jobs', icon: '🚚' },
  { label: 'Active Trip', route: '/(transporter)/active-trip', icon: '📍' },
  { label: 'Vehicle', route: '/(transporter)/vehicle', icon: '⚙️' },
];

export default function VehicleScreen() {
  const { user } = useAuthStore();
  const [vehicleNo, setVehicleNo] = useState('KA-03-HA-8812');
  const [capacity, setCapacity] = useState('2500');
  const [temp, setTemp] = useState('12');
  const [success, setSuccess] = useState(false);

  const handleSave = () => {
    setSuccess(true);
    setTimeout(() => setSuccess(false), 2000);
  };

  return (
    <ResponsiveLayout role="transporter" title="Vehicle Controls" navItems={NAV_ITEMS}>
      <Card style={styles.card}>
        <Text style={styles.title}>🚛 Vehicle Diagnostics & Capacity</Text>
        <Text style={styles.subtitle}>
          Maintain load boundaries and refrigeration temperature indexes to preserve crop freshness criteria during transit.
        </Text>

        {success ? (
          <View style={styles.successBox}>
            <Text style={styles.successText}>✓ Vehicle metrics saved successfully!</Text>
          </View>
        ) : null}

        <Input label="Vehicle Registration Number" value={vehicleNo} onChangeText={setVehicleNo} placeholder="e.g. KA-03-HA-8812" />

        <Input
          label="Maximum Payload capacity (kg)"
          value={capacity}
          onChangeText={(val) => setCapacity(val.replace(/[^0-9]/g, ''))}
          placeholder="e.g. 2500"
          keyboardType="numeric"
        />

        <Select
          label="Refrigeration Compartment Setup"
          value={temp === 'off' ? 'off' : 'on'}
          options={[
            { label: 'Active Thermal Cooling', value: 'on' },
            { label: 'Ambient Ventilation only', value: 'off' },
          ]}
          onValueChange={(val) => setTemp(val === 'off' ? 'off' : '12')}
        />

        {temp !== 'off' && (
          <Input
            label="Chamber Cool Temperature (°C)"
            value={temp}
            onChangeText={(val) => setTemp(val.replace(/[^0-9-]/g, ''))}
            placeholder="e.g. 12"
            keyboardType="numeric"
          />
        )}

        <Button title="Save Diagnostics Settings" onPress={handleSave} style={{ marginTop: 12 }} />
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
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.primaryDark,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginBottom: 16,
  },
  successBox: {
    backgroundColor: COLORS.successLight,
    padding: 10,
    borderRadius: 6,
    alignItems: 'center',
    marginBottom: 16,
  },
  successText: {
    color: COLORS.success,
    fontSize: 12,
    fontWeight: 'bold',
  },
});
