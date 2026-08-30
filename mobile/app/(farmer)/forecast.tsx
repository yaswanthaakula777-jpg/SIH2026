import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Svg, { Path, Circle, Line, Text as SvgText, Rect } from 'react-native-svg';
import { ResponsiveLayout, Card } from '../../src/components/Common';
import { COLORS } from '../../src/theme/colors';

const NAV_ITEMS = [
  { label: 'Dashboard', route: '/(farmer)/dashboard', icon: '📊' },
  { label: 'My Produce', route: '/(farmer)/produce', icon: '🌾' },
  { label: 'Pools', route: '/(farmer)/pools', icon: '🍅' },
  { label: 'Orders', route: '/(farmer)/orders', icon: '📦' },
  { label: 'Forecast', route: '/(farmer)/forecast', icon: '📈' },
];

export default function DemandForecastScreen() {
  const [range, setRange] = useState<'7' | '30' | '90'>('7');

  const getPriceForecast = () => {
    switch (range) {
      case '30':
        return { range: '₹28 - ₹34', confidence: '88%', trend: 'Steady Increase' };
      case '90':
        return { range: '₹24 - ₹30', confidence: '79%', trend: 'Seasonal Dip' };
      case '7':
      default:
        return { range: '₹31 - ₹36', confidence: '94%', trend: 'Strong Demand' };
    }
  };

  const forecast = getPriceForecast();

  // Grid SVG components
  return (
    <ResponsiveLayout role="farmer" title="Demand Forecast" navItems={NAV_ITEMS}>
      <Text style={styles.title}>Predictive Market Analytics</Text>
      <Text style={styles.subtitle}>
        Crops demand trends generated using seasonal historical trades and local harvest projections.
      </Text>

      <Card style={styles.card}>
        <View style={styles.cardHeader}>
          <Text style={styles.cropTitle}>🍅 Tomato Demand Forecast</Text>
          <View style={styles.toggleRow}>
            {(['7', '30', '90'] as const).map((r) => (
              <TouchableOpacity
                key={r}
                onPress={() => setRange(r)}
                style={[styles.toggleBtn, range === r ? styles.activeToggle : null]}
              >
                <Text style={[styles.toggleText, range === r ? styles.activeToggleText : null]}>
                  {r} Days
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* SVG Vector Line Chart */}
        <View style={styles.chartContainer}>
          <Svg height="160" width="100%" viewBox="0 0 300 160">
            {/* Grid Lines */}
            <Line x1="10" y1="20" x2="290" y2="20" stroke={COLORS.border} strokeWidth="1" strokeDasharray="4" />
            <Line x1="10" y1="60" x2="290" y2="60" stroke={COLORS.border} strokeWidth="1" strokeDasharray="4" />
            <Line x1="10" y1="100" x2="290" y2="100" stroke={COLORS.border} strokeWidth="1" strokeDasharray="4" />
            <Line x1="10" y1="140" x2="290" y2="140" stroke={COLORS.border} strokeWidth="1" />

            {/* Past Demand Path */}
            <Path
              d="M 10 100 L 50 120 L 90 80 L 130 90 L 170 50"
              fill="none"
              stroke="#B0BEC5"
              strokeWidth="3"
            />

            {/* Vertical line splitting Past / Forecast */}
            <Line x1="170" y1="10" x2="170" y2="150" stroke={COLORS.secondary} strokeWidth="1.5" strokeDasharray="2" />
            <SvgText x="175" y="15" fill={COLORS.secondary} fontSize="8" fontWeight="bold">Forecast</SvgText>
            <SvgText x="135" y="15" fill="#90A4AE" fontSize="8" fontWeight="bold">Past</SvgText>

            {/* Forecast Demand Path */}
            <Path
              d="M 170 50 L 210 40 L 250 70 L 290 30"
              fill="none"
              stroke={COLORS.primary}
              strokeWidth="3"
              strokeDasharray="4"
            />

            {/* Highlighted dots */}
            <Circle cx="170" cy="50" r="4" fill={COLORS.secondary} />
            <Circle cx="290" cy="30" r="4" fill={COLORS.primary} />

            {/* Y Axis Labels */}
            <SvgText x="12" y="18" fill={COLORS.textSecondary} fontSize="8">High</SvgText>
            <SvgText x="12" y="98" fill={COLORS.textSecondary} fontSize="8">Med</SvgText>
            <SvgText x="12" y="138" fill={COLORS.textSecondary} fontSize="8">Low</SvgText>
          </Svg>
        </View>

        <View style={styles.legendRow}>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: '#B0BEC5' }]} />
            <Text style={styles.legendLabel}>Historical Vol.</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: COLORS.primary }]} />
            <Text style={styles.legendLabel}>ML Forecasted Vol.</Text>
          </View>
        </View>

        <View style={styles.divider} />

        {/* Forecast Metadata */}
        <View style={styles.statsGrid}>
          <View style={styles.statBox}>
            <Text style={styles.statBoxLabel}>Expected Price</Text>
            <Text style={styles.statBoxVal}>{forecast.range} / kg</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statBoxLabel}>Confidence Score</Text>
            <Text style={[styles.statBoxVal, { color: COLORS.success }]}>{forecast.confidence}</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statBoxLabel}>Market Trend</Text>
            <Text style={[styles.statBoxVal, { color: COLORS.primaryDark }]}>{forecast.trend}</Text>
          </View>
        </View>
      </Card>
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
  card: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    maxWidth: 600,
    alignSelf: 'center',
    width: '100%',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  cropTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  toggleRow: {
    flexDirection: 'row',
    backgroundColor: COLORS.background,
    borderRadius: 6,
    padding: 2,
  },
  toggleBtn: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  activeToggle: {
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  toggleText: {
    fontSize: 10,
    color: COLORS.textSecondary,
    fontWeight: '600',
  },
  activeToggleText: {
    color: COLORS.primaryDark,
  },
  chartContainer: {
    backgroundColor: '#FAFAFA',
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 8,
    padding: 8,
    marginBottom: 8,
  },
  legendRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginVertical: 4,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 12,
  },
  legendDot: {
    width: 10,
    height: 4,
    borderRadius: 2,
    marginRight: 6,
  },
  legendLabel: {
    fontSize: 10,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 14,
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statBox: {
    flex: 1,
    alignItems: 'center',
  },
  statBoxLabel: {
    fontSize: 10,
    color: COLORS.textSecondary,
    marginBottom: 4,
    fontWeight: '600',
  },
  statBoxVal: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.text,
  },
});
