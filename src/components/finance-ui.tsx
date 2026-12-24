import { SymbolView } from 'expo-symbols';
import { router } from 'expo-router';
import { Image } from 'expo-image';
import type { PropsWithChildren, ReactNode } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AssetImages, Colors, IconNames, type IconName } from '@/constants/finance';

export function AppIcon({
  name,
  color = Colors.muted,
  size = 18,
}: {
  name: IconName;
  color?: string;
  size?: number;
}) {
  return <SymbolView name={IconNames[name]} tintColor={color} size={size} />;
}

export function ScreenFrame({
  children,
  scroll = true,
  contentStyle,
}: PropsWithChildren<{ scroll?: boolean; contentStyle?: StyleProp<ViewStyle> }>) {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      {scroll ? (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[styles.scrollContent, contentStyle]}>
          {children}
        </ScrollView>
      ) : (
        <View style={[styles.scrollContent, contentStyle]}>{children}</View>
      )}
    </SafeAreaView>
  );
}

export function PageHeader({
  title,
  subtitle,
  right,
  showBack = true,
}: {
  title: string;
  subtitle?: string;
  right?: ReactNode;
  showBack?: boolean;
}) {
  return (
    <View style={styles.pageHeader}>
      {showBack ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Go back"
          onPress={() => router.back()}
          style={styles.backButton}>
          <AppIcon name="back" color={Colors.text} size={17} />
        </Pressable>
      ) : (
        <View style={styles.headerSpacer} />
      )}
      <View style={styles.pageHeading}>
        <Text style={styles.pageTitle}>{title}</Text>
        {subtitle ? <Text style={styles.pageSubtitle}>{subtitle}</Text> : null}
      </View>
      {right ?? <View style={styles.headerSpacer} />}
    </View>
  );
}

export function SectionHeader({
  title,
  action,
  onAction,
}: {
  title: string;
  action?: string;
  onAction?: () => void;
}) {
  return (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {action ? (
        <Pressable onPress={onAction} hitSlop={8}>
          <Text style={styles.sectionAction}>{action}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

export function Surface({
  children,
  style,
}: PropsWithChildren<{ style?: StyleProp<ViewStyle> }>) {
  return <View style={[styles.surface, style]}>{children}</View>;
}

export function Avatar({ size = 38 }: { size?: number }) {
  return (
    <Image
      source={{ uri: AssetImages.avatar }}
      contentFit="cover"
      style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: Colors.elevated }}
      accessibilityLabel="Marcus Thompson profile photo"
    />
  );
}

export function HeaderIconButton({
  name,
  onPress,
  badge,
}: {
  name: IconName;
  onPress: () => void;
  badge?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={name === 'bell' ? 'Notifications' : name}
      onPress={onPress}
      style={styles.headerIconButton}>
      <AppIcon name={name} color={Colors.text} size={17} />
      {badge ? <View style={styles.headerBadge} /> : null}
    </Pressable>
  );
}

export function MetricCard({
  title,
  amount,
  suffix,
  note,
  progress,
  tone,
  icon,
  onPress,
}: {
  title: string;
  amount: string;
  suffix: string;
  note: string;
  progress: string;
  tone: 'blue' | 'gold';
  icon: IconName;
  onPress: () => void;
}) {
  const accent = tone === 'blue' ? Colors.blue : Colors.gold;
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={[
        styles.metricCard,
        {
          borderColor: tone === 'blue' ? '#223546' : '#3A2E1E',
          backgroundColor: tone === 'blue' ? '#101B26' : '#1D1811',
        },
      ]}>
      <View style={styles.metricTop}>
        <View style={styles.metricTitleWrap}>
          <Text style={styles.metricEyebrow}>{title}</Text>
          <Text style={styles.metricNote}>{note}</Text>
        </View>
        <View style={[styles.metricIcon, { backgroundColor: `${accent}20` }]}>
          <AppIcon name={icon} color={accent} size={16} />
        </View>
      </View>
      <View style={styles.metricAmountRow}>
        <Text style={styles.metricAmount}>{amount}</Text>
        <Text style={styles.metricSuffix}>{suffix}</Text>
      </View>
      <View style={styles.metricBottom}>
        <View>
          <Text style={styles.metricNote}>MONTHLY INCOME</Text>
          <Text style={[styles.metricProgress, { color: accent }]}>{progress}</Text>
        </View>
        <AppIcon name="arrow" color={accent} size={16} />
      </View>
    </Pressable>
  );
}

export function ActionButton({
  label,
  icon,
  onPress,
}: {
  label: string;
  icon: IconName;
  onPress: () => void;
}) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={styles.actionButton}>
      <AppIcon name={icon} color={Colors.muted} size={15} />
      <Text style={styles.actionLabel}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    width: '100%',
    maxWidth: 620,
    alignSelf: 'center',
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 26,
    gap: 20,
  },
  pageHeader: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  backButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  pageHeading: {
    flex: 1,
    gap: 2,
  },
  pageTitle: {
    color: Colors.text,
    fontSize: 17,
    fontWeight: '600',
    letterSpacing: 0.1,
  },
  pageSubtitle: {
    color: Colors.muted,
    fontSize: 11,
  },
  headerSpacer: {
    width: 36,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  sectionTitle: {
    color: Colors.text,
    fontSize: 14,
    fontWeight: '600',
    letterSpacing: 0.05,
  },
  sectionAction: {
    color: Colors.blue,
    fontSize: 11,
    fontWeight: '500',
  },
  surface: {
    backgroundColor: Colors.surface,
    borderColor: Colors.border,
    borderWidth: 1,
    borderRadius: 18,
    padding: 16,
  },
  headerIconButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerBadge: {
    position: 'absolute',
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: Colors.gold,
    top: 7,
    right: 7,
    borderWidth: 1,
    borderColor: Colors.surface,
  },
  metricCard: {
    padding: 15,
    borderWidth: 1,
    borderRadius: 17,
    gap: 13,
  },
  metricTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  metricTitleWrap: {
    gap: 4,
  },
  metricEyebrow: {
    color: Colors.text,
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
  metricNote: {
    color: Colors.muted,
    fontSize: 9,
    letterSpacing: 0.5,
  },
  metricIcon: {
    width: 29,
    height: 29,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  metricAmountRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 5,
  },
  metricAmount: {
    color: Colors.text,
    fontSize: 29,
    fontWeight: '300',
    letterSpacing: -0.8,
  },
  metricSuffix: {
    color: Colors.muted,
    fontSize: 10,
  },
  metricBottom: {
    borderTopColor: '#FFFFFF10',
    borderTopWidth: 1,
    paddingTop: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  metricProgress: {
    marginTop: 3,
    fontSize: 11,
    fontWeight: '500',
  },
  actionButton: {
    flex: 1,
    minHeight: 42,
    flexDirection: 'row',
    gap: 8,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.surface,
    borderColor: Colors.border,
    borderWidth: 1,
  },
  actionLabel: {
    color: Colors.muted,
    fontSize: 11,
    fontWeight: '500',
  },
});
