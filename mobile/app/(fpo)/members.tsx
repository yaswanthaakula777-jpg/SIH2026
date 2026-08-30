import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { ResponsiveLayout, Card, Button, Input } from '../../src/components/Common';
import { COLORS } from '../../src/theme/colors';

const NAV_ITEMS = [
  { label: 'Dashboard', route: '/(fpo)/dashboard', icon: '📊' },
  { label: 'Members', route: '/(fpo)/members', icon: '👥' },
  { label: 'Inventory', route: '/(fpo)/inventory', icon: '📦' },
  { label: 'Pools', route: '/(fpo)/pools', icon: '🍅' },
  { label: 'Revenue', route: '/(fpo)/revenue', icon: '💰' },
];

export default function FpoMembersScreen() {
  const [members, setMembers] = useState([
    { id: 'F-11', name: 'Ravi Kumar', landSize: '5 Acres', contribution: '800 kg Tomatoes', contact: '9876543210' },
    { id: 'F-12', name: 'Farmer A (Suresh)', landSize: '3 Acres', contribution: '700 kg Tomatoes', contact: '9812345678' },
    { id: 'F-13', name: 'Farmer B (Anil)', landSize: '10 Acres', contribution: '1500 kg Onions', contact: '8765432109' },
  ]);

  const [name, setName] = useState('');
  const [land, setLand] = useState('');
  const [contact, setContact] = useState('');
  const [showAdd, setShowAdd] = useState(false);

  const handleAdd = () => {
    if (!name || !contact) return;
    setMembers([
      ...members,
      {
        id: 'F-' + (members.length + 11),
        name,
        landSize: land || 'N/A',
        contribution: '0 kg',
        contact,
      },
    ]);
    setName('');
    setLand('');
    setContact('');
    setShowAdd(false);
  };

  return (
    <ResponsiveLayout role="fpo" title="Cooperative Members" navItems={NAV_ITEMS}>
      <View style={styles.headerRow}>
        <Text style={styles.title}>Cooperative Smallholder Farmers</Text>
        <Button
          title={showAdd ? 'Cancel' : '+ Add Farmer'}
          onPress={() => setShowAdd(!showAdd)}
          style={styles.addBtn}
          variant={showAdd ? 'outline' : 'primary'}
        />
      </View>

      {showAdd && (
        <Card style={styles.formCard}>
          <Text style={styles.formTitle}>Register FPO Member</Text>
          <Input label="Farmer Name" value={name} onChangeText={setName} placeholder="e.g. Mahesh Prasad" />
          <Input label="Contact Number" value={contact} onChangeText={setContact} placeholder="e.g. 9988776655" keyboardType="phone-pad" />
          <Input label="Land Size (Acres)" value={land} onChangeText={setLand} placeholder="e.g. 4 Acres" />
          <Button title="Save Registration" onPress={handleAdd} />
        </Card>
      )}

      {members.map((m) => (
        <Card key={m.id} style={styles.memberCard}>
          <View style={styles.cardHeader}>
            <View>
              <Text style={styles.memberName}>{m.name}</Text>
              <Text style={styles.memberId}>ID: {m.id} | Contact: {m.contact}</Text>
            </View>
            <View style={styles.landBadge}>
              <Text style={styles.landText}>{m.landSize}</Text>
            </View>
          </View>
          <View style={styles.divider} />
          <View style={styles.contributionBox}>
            <Text style={styles.contribLabel}>Active Season Contribution:</Text>
            <Text style={styles.contribVal}>{m.contribution}</Text>
          </View>
        </Card>
      ))}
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
  addBtn: {
    height: 36,
    paddingHorizontal: 12,
  },
  formCard: {
    backgroundColor: '#FFFFFF',
    marginBottom: 16,
    padding: 16,
  },
  formTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.primaryDark,
    marginBottom: 12,
  },
  memberCard: {
    backgroundColor: '#FFFFFF',
    marginBottom: 12,
    padding: 14,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  memberName: {
    fontSize: 15,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  memberId: {
    fontSize: 11,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  landBadge: {
    backgroundColor: COLORS.background,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  landText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  divider: {
    height: 0.5,
    backgroundColor: COLORS.border,
    marginVertical: 10,
  },
  contributionBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  contribLabel: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  contribVal: {
    fontSize: 12,
    fontWeight: 'bold',
    color: COLORS.primaryDark,
  },
});
