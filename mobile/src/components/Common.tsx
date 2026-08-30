import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  Modal,
  StyleSheet,
  ActivityIndicator,
  ScrollView,
  useWindowDimensions,
  Platform,
} from 'react-native';
import { router } from 'expo-router';
import { COLORS } from '../theme/colors';

// ----------------------------------------------------
// Responsive Layout & Navigation Wrapper
// ----------------------------------------------------
interface NavigationItem {
  label: string;
  route: string;
  icon: string;
}

export function ResponsiveLayout({
  children,
  role,
  title,
  navItems = [],
}: {
  children: React.ReactNode;
  role?: 'farmer' | 'buyer' | 'fpo' | 'transporter' | 'admin' | 'auth';
  title?: string;
  navItems?: NavigationItem[];
}) {
  const { width } = useWindowDimensions();
  const isWeb = width > 768;

  const handleNav = (route: string) => {
    router.replace(route as any);
  };

  return (
    <View style={styles.responsiveContainer}>
      {/* Top Header for Mobile & Web */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Text style={styles.headerTitle}>{title || 'FarmFresh'}</Text>
          {role && (
            <View style={[styles.roleBadge, { backgroundColor: COLORS.primaryLight }]}>
              <Text style={[styles.roleBadgeText, { color: COLORS.primaryDark }]}>
                {role.toUpperCase()}
              </Text>
            </View>
          )}
        </View>
        <TouchableOpacity
          onPress={() => router.push('/common/notifications')}
          style={styles.notificationBtn}
        >
          <Text style={{ fontSize: 20 }}>🔔</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.bodyContainer}>
        {/* Sidebar for Web / Desktop */}
        {isWeb && navItems.length > 0 && (
          <View style={styles.sidebar}>
            {navItems.map((item, idx) => (
              <TouchableOpacity
                key={idx}
                style={styles.sidebarItem}
                onPress={() => handleNav(item.route)}
              >
                <Text style={styles.sidebarIcon}>{item.icon}</Text>
                <Text style={styles.sidebarLabel}>{item.label}</Text>
              </TouchableOpacity>
            ))}
            <View style={{ flex: 1 }} />
            <TouchableOpacity
              style={[styles.sidebarItem, { borderTopWidth: 1, borderTopColor: COLORS.border }]}
              onPress={() => router.push('/common/settings')}
            >
              <Text style={styles.sidebarIcon}>⚙️</Text>
              <Text style={styles.sidebarLabel}>Settings</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Main Content Area */}
        <View style={styles.contentArea}>
          <ScrollView contentContainerStyle={styles.scrollContent}>
            {children}
          </ScrollView>

          {/* Bottom Navigation for Mobile */}
          {!isWeb && navItems.length > 0 && (
            <View style={styles.bottomNav}>
              {navItems.slice(0, 5).map((item, idx) => (
                <TouchableOpacity
                  key={idx}
                  style={styles.bottomNavItem}
                  onPress={() => handleNav(item.route)}
                >
                  <Text style={styles.bottomNavIcon}>{item.icon}</Text>
                  <Text style={styles.bottomNavLabel} numberOfLines={1}>
                    {item.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>
      </View>
    </View>
  );
}

// ----------------------------------------------------
// Reusable Atoms & Simple Layouts
// ----------------------------------------------------

export function Button({
  title,
  onPress,
  variant = 'primary',
  loading = false,
  disabled = false,
  style,
}: {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'text' | 'danger';
  loading?: boolean;
  disabled?: boolean;
  style?: any;
}) {
  const getBtnStyle = () => {
    switch (variant) {
      case 'secondary':
        return { backgroundColor: COLORS.secondary };
      case 'outline':
        return { backgroundColor: 'transparent', borderWidth: 1, borderColor: COLORS.primary };
      case 'text':
        return { backgroundColor: 'transparent' };
      case 'danger':
        return { backgroundColor: COLORS.error };
      case 'primary':
      default:
        return { backgroundColor: COLORS.primary };
    }
  };

  const getTextStyle = () => {
    switch (variant) {
      case 'outline':
      case 'text':
        return { color: COLORS.primary, fontWeight: '600' as const };
      default:
        return { color: '#FFFFFF', fontWeight: '600' as const };
    }
  };

  return (
    <TouchableOpacity
      style={[
        styles.button,
        getBtnStyle(),
        (disabled || loading) && { opacity: 0.6 },
        style,
      ]}
      onPress={onPress}
      disabled={disabled || loading}
    >
      {loading ? (
        <ActivityIndicator color={variant === 'outline' || variant === 'text' ? COLORS.primary : '#FFFFFF'} />
      ) : (
        <Text style={[styles.btnText, getTextStyle()]}>{title}</Text>
      )}
    </TouchableOpacity>
  );
}

export function Input({
  label,
  value,
  onChangeText,
  placeholder,
  secureTextEntry,
  keyboardType = 'default',
  error,
  multiline = false,
  numberOfLines = 1,
}: {
  label: string;
  value: string;
  onChangeText: (val: string) => void;
  placeholder?: string;
  secureTextEntry?: boolean;
  keyboardType?: 'default' | 'numeric' | 'phone-pad' | 'email-address';
  error?: string;
  multiline?: boolean;
  numberOfLines?: number;
}) {
  return (
    <View style={styles.inputContainer}>
      <Text style={styles.inputLabel}>{label}</Text>
      <TextInput
        style={[
          styles.textInput,
          error ? { borderColor: COLORS.error } : null,
          multiline ? { height: 80, textAlignVertical: 'top' } : null,
        ]}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
        multiline={multiline}
        numberOfLines={numberOfLines}
      />
      {error ? <Text style={styles.inputError}>{error}</Text> : null}
    </View>
  );
}

export function Select({
  label,
  value,
  options,
  onValueChange,
  placeholder = 'Select option',
}: {
  label: string;
  value: string;
  options: { label: string; value: string }[];
  onValueChange: (val: string) => void;
  placeholder?: string;
}) {
  const [visible, setVisible] = useState(false);

  const selectedOption = options.find((o) => o.value === value);

  return (
    <View style={styles.inputContainer}>
      <Text style={styles.inputLabel}>{label}</Text>
      <TouchableOpacity
        style={styles.selectTrigger}
        onPress={() => setVisible(true)}
      >
        <Text style={styles.selectTriggerText}>
          {selectedOption ? selectedOption.label : placeholder}
        </Text>
        <Text style={{ fontSize: 12 }}>▼</Text>
      </TouchableOpacity>

      <Modal
        visible={visible}
        transparent
        animationType="fade"
        onRequestClose={() => setVisible(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setVisible(false)}
        >
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>{label}</Text>
            </View>
            <ScrollView style={{ maxHeight: 250 }}>
              {options.map((opt, idx) => (
                <TouchableOpacity
                  key={idx}
                  style={[
                    styles.optionItem,
                    opt.value === value ? { backgroundColor: COLORS.primaryLight } : null,
                  ]}
                  onPress={() => {
                    onValueChange(opt.value);
                    setVisible(false);
                  }}
                >
                  <Text
                    style={[
                      styles.optionItemText,
                      opt.value === value ? { color: COLORS.primaryDark, fontWeight: 'bold' } : null,
                    ]}
                  >
                    {opt.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
}

export function Card({
  children,
  onPress,
  style,
}: {
  children: React.ReactNode;
  onPress?: () => void;
  style?: any;
}) {
  if (onPress) {
    return (
      <TouchableOpacity
        style={[styles.card, style]}
        onPress={onPress}
        activeOpacity={0.9}
      >
        {children}
      </TouchableOpacity>
    );
  }
  return (
    <View style={[styles.card, style]}>
      {children}
    </View>
  );
}

export function StatCard({
  label,
  value,
  unit = '',
  subtitle = '',
  badge = '',
  badgeColor = COLORS.primary,
}: {
  label: string;
  value: string | number;
  unit?: string;
  subtitle?: string;
  badge?: string;
  badgeColor?: string;
}) {
  return (
    <Card style={styles.statCard}>
      <View style={styles.statCardRow}>
        <Text style={styles.statLabel}>{label}</Text>
        {badge ? (
          <View style={[styles.smallBadge, { backgroundColor: badgeColor + '20' }]}>
            <Text style={[styles.smallBadgeText, { color: badgeColor }]}>{badge}</Text>
          </View>
        ) : null}
      </View>
      <Text style={styles.statValue}>
        {value}
        <Text style={styles.statUnit}> {unit}</Text>
      </Text>
      {subtitle ? <Text style={styles.statSubtitle}>{subtitle}</Text> : null}
    </Card>
  );
}

export function Badge({
  label,
  status = 'info',
}: {
  label: string;
  status?: 'info' | 'success' | 'warning' | 'danger';
}) {
  const getColor = () => {
    switch (status) {
      case 'success':
        return { bg: COLORS.successLight, text: COLORS.success };
      case 'warning':
        return { bg: COLORS.warningLight, text: COLORS.warning };
      case 'danger':
        return { bg: COLORS.errorLight, text: COLORS.error };
      case 'info':
      default:
        return { bg: COLORS.infoLight, text: COLORS.info };
    }
  };

  const colors = getColor();

  return (
    <View style={[styles.badge, { backgroundColor: colors.bg }]}>
      <Text style={[styles.badgeText, { color: colors.text }]}>{label}</Text>
    </View>
  );
}

export function SpoilageBadge({ score }: { score: number }) {
  let color = COLORS.success;
  let label = 'Low Risk';
  if (score > 40 && score <= 75) {
    color = COLORS.warning;
    label = 'Medium Risk';
  } else if (score > 75) {
    color = COLORS.error;
    label = 'High Risk';
  }

  return (
    <View style={[styles.spoilageBadge, { borderColor: color }]}>
      <View style={[styles.spoilageBadgeDot, { backgroundColor: color }]} />
      <Text style={[styles.spoilageBadgeText, { color }]}>
        {score}/100 - {label}
      </Text>
    </View>
  );
}

export function MatchScore({ score }: { score: number }) {
  return (
    <View style={styles.matchScoreContainer}>
      <Text style={styles.matchScoreText}>{score}% Match</Text>
    </View>
  );
}

export function LoadingSpinner({ text }: { text?: string }) {
  return (
    <View style={styles.center}>
      <ActivityIndicator size="large" color={COLORS.primary} />
      {text ? <Text style={styles.spinnerText}>{text}</Text> : null}
    </View>
  );
}

export function ErrorState({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <View style={styles.center}>
      <Text style={{ fontSize: 32, marginBottom: 8 }}>⚠️</Text>
      <Text style={styles.errorTitle}>Oops! Something went wrong</Text>
      <Text style={styles.errorSubtitle}>{message}</Text>
      {onRetry ? (
        <Button style={{ marginTop: 16 }} title="Retry" onPress={onRetry} variant="outline" />
      ) : null}
    </View>
  );
}

export function EmptyState({ message, title = 'No data found' }: { message: string; title?: string }) {
  return (
    <View style={styles.center}>
      <Text style={{ fontSize: 36, marginBottom: 12 }}>📦</Text>
      <Text style={styles.emptyTitle}>{title}</Text>
      <Text style={styles.emptySubtitle}>{message}</Text>
    </View>
  );
}

export function SearchBar({
  value,
  onChangeText,
  placeholder = 'Search...',
}: {
  value: string;
  onChangeText: (val: string) => void;
  placeholder?: string;
}) {
  return (
    <View style={styles.searchBarContainer}>
      <Text style={{ fontSize: 16, marginRight: 6 }}>🔍</Text>
      <TextInput
        style={styles.searchBarInput}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
      />
    </View>
  );
}

// ----------------------------------------------------
// Domain Cards & Lists
// ----------------------------------------------------

export function ProduceCard({
  item,
  onPress,
}: {
  item: {
    id: string;
    crop: string;
    variety: string;
    grade: string;
    price: number;
    quantity: number;
    unit: string;
    distance?: number;
    freshness?: number;
    spoilageRisk?: number;
    match?: number;
    farmLocation?: string;
  };
  onPress?: () => void;
}) {
  return (
    <Card onPress={onPress} style={styles.produceCard}>
      <View style={styles.produceRow}>
        <View style={{ flex: 1 }}>
          <Text style={styles.produceTitle}>
            Grade {item.grade} {item.crop}
          </Text>
          <Text style={styles.produceSubtitle}>Variety: {item.variety}</Text>
        </View>
        {item.match !== undefined && <MatchScore score={item.match} />}
      </View>

      <View style={styles.produceStats}>
        <View style={styles.produceStatItem}>
          <Text style={styles.produceStatLabel}>Price</Text>
          <Text style={styles.produceStatValue}>₹{item.price}/{item.unit}</Text>
        </View>
        <View style={styles.produceStatItem}>
          <Text style={styles.produceStatLabel}>Quantity</Text>
          <Text style={styles.produceStatValue}>
            {item.quantity} {item.unit}
          </Text>
        </View>
        {item.distance !== undefined && (
          <View style={styles.produceStatItem}>
            <Text style={styles.produceStatLabel}>Distance</Text>
            <Text style={styles.produceStatValue}>{item.distance} km away</Text>
          </View>
        )}
      </View>

      <View style={styles.produceFooter}>
        {item.spoilageRisk !== undefined && <SpoilageBadge score={item.spoilageRisk} />}
        {item.freshness !== undefined && (
          <Text style={styles.freshnessText}>Freshness: {item.freshness}%</Text>
        )}
      </View>
    </Card>
  );
}

export function OrderCard({
  order,
  onPress,
}: {
  order: {
    id: string;
    crop: string;
    quantity: number;
    unit: string;
    price: number;
    status: string;
    buyerName?: string;
    farmerName?: string;
    date: string;
  };
  onPress: () => void;
}) {
  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'completed':
        return 'success';
      case 'in transit':
      case 'picked up':
        return 'info';
      case 'cancelled':
        return 'danger';
      default:
        return 'warning';
    }
  };

  return (
    <Card onPress={onPress} style={styles.orderCard}>
      <View style={styles.orderHeader}>
        <Text style={styles.orderId}>Order #{order.id}</Text>
        <Badge label={order.status} status={getStatusColor(order.status) as any} />
      </View>
      <Text style={styles.orderProduct}>
        {order.quantity} {order.unit} {order.crop}
      </Text>
      <Text style={styles.orderMeta}>
        Value: ₹{order.quantity * order.price} | {order.buyerName ? `Buyer: ${order.buyerName}` : `Seller: ${order.farmerName}`}
      </Text>
      <Text style={styles.orderDate}>{order.date}</Text>
    </Card>
  );
}

export function AuctionCard({
  auction,
  onPress,
}: {
  auction: {
    id: string;
    crop: string;
    quantity: number;
    unit: string;
    grade: string;
    currentBid: number;
    timeLeft: string;
    bidsCount: number;
    type: 'buyer' | 'seller';
  };
  onPress: () => void;
}) {
  return (
    <Card onPress={onPress} style={styles.auctionCard}>
      <View style={styles.auctionHeader}>
        <Text style={styles.auctionTitle}>
          {auction.crop.toUpperCase()} AUCTION
        </Text>
        <View style={styles.auctionTypeBadge}>
          <Text style={{ fontSize: 10, color: COLORS.primaryDark, fontWeight: 'bold' }}>
            {auction.type.toUpperCase()}-INITIATED
          </Text>
        </View>
      </View>
      <Text style={styles.auctionMeta}>
        {auction.quantity} {auction.unit} | Grade {auction.grade}
      </Text>

      <View style={styles.auctionBidRow}>
        <View>
          <Text style={styles.bidLabel}>Current Best Bid</Text>
          <Text style={styles.bidValue}>₹{auction.currentBid}/{auction.unit}</Text>
        </View>
        <View style={{ alignItems: 'flex-end' }}>
          <Text style={styles.bidLabel}>Time Remaining</Text>
          <Text style={styles.bidTime}>{auction.timeLeft}</Text>
        </View>
      </View>
      <View style={styles.auctionFooter}>
        <Text style={styles.bidsCount}>{auction.bidsCount} bids placed</Text>
        <Text style={styles.viewAuctionLink}>Place Bid →</Text>
      </View>
    </Card>
  );
}

export function PoolCard({
  pool,
  onPress,
}: {
  pool: {
    id: string;
    crop: string;
    requiredQty: number;
    currentQty: number;
    unit: string;
    saving: number;
    membersCount: number;
    deadline: string;
  };
  onPress: () => void;
}) {
  const percent = Math.min(100, Math.round((pool.currentQty / pool.requiredQty) * 100));

  return (
    <Card onPress={onPress} style={styles.poolCard}>
      <View style={styles.poolHeader}>
        <Text style={styles.poolTitle}>🍅 Collective Pool: {pool.crop}</Text>
        <Text style={styles.poolSaving}>Save ₹{pool.saving} Transport</Text>
      </View>
      <Text style={styles.poolSub}>
        Progress: {pool.currentQty} / {pool.requiredQty} {pool.unit} ({percent}%)
      </Text>
      <View style={styles.progressContainer}>
        <View style={[styles.progressBar, { width: `${percent}%` }]} />
      </View>
      <View style={styles.poolFooter}>
        <Text style={styles.poolFooterText}>{pool.membersCount} Farmers Joined</Text>
        <Text style={styles.poolFooterText}>Ends: {pool.deadline}</Text>
      </View>
    </Card>
  );
}

export function NotificationCard({
  notification,
  onPress,
}: {
  notification: {
    id: string;
    title: string;
    message: string;
    time: string;
    read: boolean;
  };
  onPress?: () => void;
}) {
  return (
    <Card
      onPress={onPress}
      style={[styles.notificationCard, !notification.read ? { borderLeftWidth: 4, borderLeftColor: COLORS.primary } : null]}
    >
      <View style={styles.notificationContent}>
        <Text style={[styles.notificationTitle, !notification.read ? { fontWeight: 'bold' } : null]}>
          {notification.title}
        </Text>
        <Text style={styles.notificationMessage}>{notification.message}</Text>
        <Text style={styles.notificationTime}>{notification.time}</Text>
      </View>
    </Card>
  );
}

// ----------------------------------------------------
// Specialized Domain Displays
// ----------------------------------------------------

export function StatusTimeline({
  steps,
  currentStepIndex,
}: {
  steps: string[];
  currentStepIndex: number;
}) {
  return (
    <View style={styles.timelineContainer}>
      {steps.map((step, idx) => {
        const isDone = idx < currentStepIndex;
        const isCurrent = idx === currentStepIndex;
        const isPending = idx > currentStepIndex;

        return (
          <View key={idx} style={styles.timelineItem}>
            <View style={styles.timelineLeft}>
              <View
                style={[
                  styles.timelineDot,
                  isDone && { backgroundColor: COLORS.success },
                  isCurrent && { backgroundColor: COLORS.primary, transform: [{ scale: 1.2 }] },
                  isPending && { backgroundColor: COLORS.border },
                ]}
              >
                {isDone && <Text style={styles.timelineCheck}>✓</Text>}
              </View>
              {idx < steps.length - 1 && (
                <View
                  style={[
                    styles.timelineLine,
                    idx < currentStepIndex ? { backgroundColor: COLORS.success } : null,
                  ]}
                />
              )}
            </View>
            <View style={styles.timelineRight}>
              <Text
                style={[
                  styles.timelineText,
                  isCurrent && { color: COLORS.primary, fontWeight: 'bold' },
                  isDone && { color: COLORS.text },
                  isPending && { color: COLORS.textSecondary },
                ]}
              >
                {step}
              </Text>
            </View>
          </View>
        );
      })}
    </View>
  );
}

export function PriceComparison({
  rows,
}: {
  rows: {
    metric: string;
    sellerA: string | number;
    sellerB: string | number;
    pool: string | number;
    isRecommended?: boolean;
  }[];
}) {
  return (
    <ScrollView horizontal style={{ marginVertical: 12 }}>
      <View style={styles.table}>
        {/* Table Header */}
        <View style={[styles.tableRow, styles.tableHeader]}>
          <Text style={[styles.tableCell, styles.tableHeaderCell, { width: 120 }]}>Metrics</Text>
          <Text style={[styles.tableCell, styles.tableHeaderCell, { width: 100 }]}>Seller A</Text>
          <Text style={[styles.tableCell, styles.tableHeaderCell, { width: 100 }]}>Seller B</Text>
          <Text style={[styles.tableCell, styles.tableHeaderCell, { width: 100, color: COLORS.primaryDark }]}>
            Collective Pool
          </Text>
        </View>

        {/* Table Body */}
        {rows.map((row, idx) => (
          <View
            key={idx}
            style={[
              styles.tableRow,
              row.isRecommended ? { backgroundColor: COLORS.primaryLight + '40' } : null,
            ]}
          >
            <Text style={[styles.tableCell, { width: 120, fontWeight: '500' }]}>{row.metric}</Text>
            <Text style={[styles.tableCell, { width: 100 }]}>{row.sellerA}</Text>
            <Text style={[styles.tableCell, { width: 100 }]}>{row.sellerB}</Text>
            <Text
              style={[
                styles.tableCell,
                { width: 100, fontWeight: row.isRecommended ? 'bold' : 'normal' },
                row.isRecommended ? { color: COLORS.primaryDark } : null,
              ]}
            >
              {row.pool}
            </Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

export function RouteCard({
  route,
}: {
  route: {
    pickups: { name: string; quantity: number; status: string }[];
    destination: string;
    distance: number;
    duration: string;
    capacity: number;
    utilization: number;
  };
}) {
  return (
    <Card style={styles.routeCard}>
      <Text style={styles.routeHeader}>🚛 Optimized Transit Route</Text>
      <View style={styles.routeDetails}>
        <Text style={styles.routeLabel}>Pickups sequence:</Text>
        {route.pickups.map((p, idx) => (
          <View key={idx} style={styles.routeStopRow}>
            <Text style={{ marginRight: 6 }}>📍</Text>
            <Text style={styles.routeStopText}>
              Stop {idx + 1}: {p.name} — {p.quantity} kg ({p.status})
            </Text>
          </View>
        ))}
        <View style={[styles.routeStopRow, { marginTop: 8 }]}>
          <Text style={{ marginRight: 6 }}>🏢</Text>
          <Text style={[styles.routeStopText, { fontWeight: 'bold' }]}>
            Destination: {route.destination}
          </Text>
        </View>
      </View>

      <View style={styles.routeMetricsRow}>
        <View>
          <Text style={styles.routeMetricLabel}>Est. Distance</Text>
          <Text style={styles.routeMetricVal}>{route.distance} km</Text>
        </View>
        <View>
          <Text style={styles.routeMetricLabel}>Est. Duration</Text>
          <Text style={styles.routeMetricVal}>{route.duration}</Text>
        </View>
        <View>
          <Text style={styles.routeMetricLabel}>Load Util.</Text>
          <Text style={styles.routeMetricVal}>{route.utilization}%</Text>
        </View>
      </View>
      <Text style={styles.routeCapacity}>
        Vehicle Capacity: {route.capacity} kg | Current Load: {Math.round(route.capacity * (route.utilization / 100))} kg
      </Text>
    </Card>
  );
}

// ----------------------------------------------------
// Stylesheet
// ----------------------------------------------------

const styles = StyleSheet.create({
  responsiveContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    height: 60,
    backgroundColor: COLORS.primaryDark,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    zIndex: 10,
    ...Platform.select({
      web: {
        position: 'sticky' as any,
        top: 0,
      },
    }),
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  roleBadge: {
    marginLeft: 8,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  roleBadgeText: {
    fontSize: 10,
    fontWeight: 'bold',
  },
  notificationBtn: {
    padding: 6,
  },
  bodyContainer: {
    flex: 1,
    flexDirection: 'row',
  },
  sidebar: {
    width: 240,
    backgroundColor: '#FFFFFF',
    borderRightWidth: 1,
    borderRightColor: COLORS.border,
    paddingVertical: 16,
    paddingHorizontal: 8,
  },
  sidebarItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 8,
    marginBottom: 4,
  },
  sidebarIcon: {
    fontSize: 18,
    marginRight: 12,
  },
  sidebarLabel: {
    fontSize: 14,
    color: COLORS.text,
    fontWeight: '500',
  },
  contentArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 80, // Space for mobile bottom nav
  },
  bottomNav: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 64,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingBottom: 8,
  },
  bottomNavItem: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  bottomNavIcon: {
    fontSize: 20,
  },
  bottomNavLabel: {
    fontSize: 10,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  button: {
    height: 48,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginVertical: 6,
  },
  btnText: {
    fontSize: 16,
  },
  inputContainer: {
    marginBottom: 16,
    width: '100%',
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 6,
  },
  textInput: {
    height: 48,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 16,
    backgroundColor: '#FFFFFF',
  },
  inputError: {
    color: COLORS.error,
    fontSize: 12,
    marginTop: 4,
  },
  selectTrigger: {
    height: 48,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 8,
    paddingHorizontal: 12,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  selectTriggerText: {
    fontSize: 16,
    color: COLORS.text,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '85%',
    maxWidth: 400,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  modalHeader: {
    marginBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    paddingBottom: 8,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  optionItem: {
    paddingVertical: 14,
    paddingHorizontal: 12,
    borderRadius: 6,
  },
  optionItemText: {
    fontSize: 16,
    color: COLORS.text,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 16,
    marginBottom: 12,
  },
  statCard: {
    flex: 1,
    minWidth: 140,
    marginHorizontal: 4,
  },
  statCardRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: COLORS.textSecondary,
    fontWeight: '600',
  },
  smallBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  smallBadgeText: {
    fontSize: 9,
    fontWeight: 'bold',
  },
  statValue: {
    fontSize: 22,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  statUnit: {
    fontSize: 12,
    color: COLORS.textSecondary,
    fontWeight: 'normal',
  },
  statSubtitle: {
    fontSize: 11,
    color: COLORS.textSecondary,
    marginTop: 4,
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    alignSelf: 'flex-start',
  },
  badgeText: {
    fontSize: 11,
    fontWeight: 'bold',
  },
  spoilageBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 3,
    backgroundColor: '#FFFFFF',
  },
  spoilageBadgeDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 6,
  },
  spoilageBadgeText: {
    fontSize: 10,
    fontWeight: 'bold',
  },
  matchScoreContainer: {
    backgroundColor: COLORS.primaryDark,
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  matchScoreText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  spinnerText: {
    marginTop: 12,
    color: COLORS.textSecondary,
    fontSize: 14,
  },
  errorTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text,
    marginTop: 12,
  },
  errorSubtitle: {
    fontSize: 14,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: 4,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  emptySubtitle: {
    fontSize: 14,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: 4,
  },
  searchBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 44,
    marginBottom: 12,
  },
  searchBarInput: {
    flex: 1,
    fontSize: 16,
    color: COLORS.text,
  },
  produceCard: {
    borderLeftWidth: 4,
    borderLeftColor: COLORS.primary,
  },
  produceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  produceTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  produceSubtitle: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  produceStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 0.5,
    borderBottomColor: COLORS.border,
    marginBottom: 8,
  },
  produceStatItem: {
    flex: 1,
  },
  produceStatLabel: {
    fontSize: 10,
    color: COLORS.textSecondary,
    marginBottom: 2,
  },
  produceStatValue: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  produceFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  freshnessText: {
    fontSize: 11,
    color: COLORS.primaryDark,
    fontWeight: '600',
  },
  orderCard: {
    borderLeftWidth: 4,
    borderLeftColor: COLORS.secondary,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  orderId: {
    fontSize: 12,
    fontWeight: 'bold',
    color: COLORS.textSecondary,
  },
  orderProduct: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 4,
  },
  orderMeta: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginBottom: 4,
  },
  orderDate: {
    fontSize: 11,
    color: COLORS.textSecondary,
    alignSelf: 'flex-end',
  },
  auctionCard: {
    borderLeftWidth: 4,
    borderLeftColor: COLORS.info,
  },
  auctionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  auctionTitle: {
    fontSize: 13,
    fontWeight: 'bold',
    color: COLORS.textSecondary,
  },
  auctionTypeBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    backgroundColor: COLORS.primaryLight,
    borderRadius: 4,
  },
  auctionMeta: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 8,
  },
  auctionBidRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: COLORS.background,
    padding: 8,
    borderRadius: 6,
    marginBottom: 8,
  },
  bidLabel: {
    fontSize: 10,
    color: COLORS.textSecondary,
    marginBottom: 2,
  },
  bidValue: {
    fontSize: 15,
    fontWeight: 'bold',
    color: COLORS.primaryDark,
  },
  bidTime: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.error,
  },
  auctionFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  bidsCount: {
    fontSize: 11,
    color: COLORS.textSecondary,
  },
  viewAuctionLink: {
    fontSize: 12,
    color: COLORS.primary,
    fontWeight: 'bold',
  },
  poolCard: {
    borderLeftWidth: 4,
    borderLeftColor: COLORS.primary,
  },
  poolHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  poolTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  poolSaving: {
    fontSize: 11,
    fontWeight: 'bold',
    color: COLORS.success,
  },
  poolSub: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginBottom: 6,
  },
  progressContainer: {
    height: 6,
    backgroundColor: COLORS.border,
    borderRadius: 3,
    marginBottom: 8,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    backgroundColor: COLORS.primary,
  },
  poolFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  poolFooterText: {
    fontSize: 11,
    color: COLORS.textSecondary,
  },
  notificationCard: {
    padding: 12,
    marginBottom: 8,
  },
  notificationContent: {
    flex: 1,
  },
  notificationTitle: {
    fontSize: 14,
    color: COLORS.text,
    marginBottom: 2,
  },
  notificationMessage: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginBottom: 4,
  },
  notificationTime: {
    fontSize: 10,
    color: COLORS.textSecondary,
    alignSelf: 'flex-end',
  },
  timelineContainer: {
    marginVertical: 12,
    paddingHorizontal: 8,
  },
  timelineItem: {
    flexDirection: 'row',
    minHeight: 48,
  },
  timelineLeft: {
    alignItems: 'center',
    marginRight: 12,
    width: 20,
  },
  timelineDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  timelineCheck: {
    fontSize: 10,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  timelineLine: {
    width: 2,
    flex: 1,
    backgroundColor: COLORS.border,
    marginVertical: 2,
  },
  timelineRight: {
    flex: 1,
    paddingBottom: 16,
    justifyContent: 'center',
  },
  timelineText: {
    fontSize: 13,
    color: COLORS.text,
  },
  table: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
    overflow: 'hidden',
  },
  tableRow: {
    flexDirection: 'row',
    borderBottomWidth: 0.5,
    borderBottomColor: COLORS.border,
    paddingVertical: 10,
    paddingHorizontal: 12,
    alignItems: 'center',
  },
  tableHeader: {
    backgroundColor: COLORS.background,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  tableCell: {
    fontSize: 12,
    color: COLORS.text,
    textAlign: 'center',
  },
  tableHeaderCell: {
    fontWeight: 'bold',
    color: COLORS.text,
  },
  routeCard: {
    borderLeftWidth: 4,
    borderLeftColor: COLORS.info,
  },
  routeHeader: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 8,
  },
  routeDetails: {
    marginBottom: 12,
  },
  routeLabel: {
    fontSize: 12,
    color: COLORS.textSecondary,
    fontWeight: '600',
    marginBottom: 4,
  },
  routeStopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  routeStopText: {
    fontSize: 13,
    color: COLORS.text,
  },
  routeMetricsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: COLORS.background,
    padding: 8,
    borderRadius: 6,
    marginBottom: 8,
  },
  routeMetricLabel: {
    fontSize: 10,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
  routeMetricVal: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.text,
    textAlign: 'center',
  },
  routeCapacity: {
    fontSize: 11,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
});
