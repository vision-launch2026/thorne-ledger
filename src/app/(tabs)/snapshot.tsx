import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import {
  AppIcon,
  PageHeader,
  ScreenFrame,
  SectionHeader,
  Surface,
} from '@/components/finance-ui';
import { Colors } from '@/constants/finance';

export default function SnapshotScreen() {
  return (
    <ScreenFrame contentStyle={styles.content}>
      <PageHeader title="Snapshot" subtitle="Your portfolio at a glance" showBack={false} />

      <Surface style={styles.totalCard}>
        <View style={styles.row}>
          <View>
            <Text style={styles.eyebrow}>TOTAL INVESTED</Text>
            <Text style={styles.total}>£627,400</Text>
          </View>
          <View style={styles.iconCircle}>
            <AppIcon name="briefcase" color={Colors.blue} size={18} />
          </View>
        </View>
        <View style={styles.stats}>
          <Stat label="CURRENT RETURN" value="6.1%" color={Colors.green} />
          <Stat label="PROPERTIES" value="4" color={Colors.blue} />
          <Stat label="TOTAL GROWTH" value="+8.4%" color={Colors.green} />
        </View>
      </Surface>

      <View>
        <SectionHeader title="Income targets" />
        <Surface style={styles.incomeCard}>
          <IncomeLine title="Rental income" amount="£24,000" current="£13,600 / mo" icon="rental" />
          <View style={styles.separator} />
          <IncomeLine title="Stock income" amount="£9,600" current="£5,400 / mo" icon="stocks" />
        </Surface>
      </View>

      <View>
        <SectionHeader title="Your properties" action="View opportunities" onAction={() => router.push('/(tabs)/opportunities')} />
        <Surface style={styles.property}>
          <View style={styles.propertyIcon}>
            <AppIcon name="building" color={Colors.blue} size={18} />
          </View>
          <View style={styles.propertyCopy}>
            <Text style={styles.propertyTitle}>Manchester Residential Portfolio</Text>
            <Text style={styles.muted}>Residential · Manchester</Text>
          </View>
          <View style={styles.returnCopy}>
            <Text style={[styles.returnValue, { color: Colors.green }]}>6.2%</Text>
            <Text style={styles.muted}>yield</Text>
          </View>
        </Surface>
        <Surface style={styles.property}>
          <View style={[styles.propertyIcon, { backgroundColor: Colors.goldDeep }]}>
            <AppIcon name="building" color={Colors.gold} size={18} />
          </View>
          <View style={styles.propertyCopy}>
            <Text style={styles.propertyTitle}>Northern Growth Fund</Text>
            <Text style={styles.muted}>Residential · Leeds</Text>
          </View>
          <View style={styles.returnCopy}>
            <Text style={[styles.returnValue, { color: Colors.green }]}>5.9%</Text>
            <Text style={styles.muted}>yield</Text>
          </View>
        </Surface>
      </View>

      <Surface style={styles.notice}>
        <AppIcon name="calendar" color={Colors.blue} size={18} />
        <View style={styles.noticeCopy}>
          <Text style={styles.propertyTitle}>Next portfolio review</Text>
          <Text style={styles.muted}>Your quarterly update is expected on 15 June 2024.</Text>
        </View>
      </Surface>
    </ScreenFrame>
  );
}

function Stat({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <View style={styles.stat}>
      <Text style={styles.eyebrow}>{label}</Text>
      <Text style={[styles.statValue, { color }]}>{value}</Text>
    </View>
  );
}

function IncomeLine({
  title,
  amount,
  current,
  icon,
}: {
  title: string;
  amount: string;
  current: string;
  icon: 'rental' | 'stocks';
}) {
  return (
    <View style={styles.incomeLine}>
      <View style={styles.iconCircle}>
        <AppIcon name={icon} color={Colors.blue} size={16} />
      </View>
      <View style={styles.incomeCopy}>
        <Text style={styles.propertyTitle}>{title}</Text>
        <Text style={styles.muted}>Target {amount} / month</Text>
      </View>
      <Text style={styles.current}>{current}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  content: { gap: 20 },
  totalCard: { padding: 19 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  eyebrow: { color: Colors.muted, fontSize: 8, letterSpacing: 0.65, fontWeight: '600' },
  total: { color: Colors.text, fontSize: 34, fontWeight: '300', marginTop: 8 },
  iconCircle: {
    width: 34,
    height: 34,
    borderRadius: 11,
    backgroundColor: Colors.blueDeep,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopColor: Colors.border,
    borderTopWidth: 1,
    marginTop: 18,
    paddingTop: 14,
  },
  stat: { gap: 6 },
  statValue: { fontSize: 14, fontWeight: '600' },
  incomeCard: { gap: 14 },
  incomeLine: { flexDirection: 'row', alignItems: 'center', gap: 11 },
  incomeCopy: { flex: 1, gap: 4 },
  propertyTitle: { color: Colors.text, fontSize: 11, fontWeight: '600' },
  muted: { color: Colors.muted, fontSize: 9, lineHeight: 14 },
  current: { color: Colors.blue, fontSize: 9, fontWeight: '500' },
  separator: { height: 1, backgroundColor: Colors.border },
  property: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
    marginBottom: 8,
    padding: 13,
  },
  propertyIcon: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: Colors.blueDeep,
    alignItems: 'center',
    justifyContent: 'center',
  },
  propertyCopy: { flex: 1, gap: 4 },
  returnCopy: { alignItems: 'flex-end', gap: 3 },
  returnValue: { fontSize: 12, fontWeight: '600' },
  notice: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  noticeCopy: { flex: 1, gap: 4 },
});
