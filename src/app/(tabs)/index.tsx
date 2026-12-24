import { router } from 'expo-router';
import { Image } from 'expo-image';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import {
  ActionButton,
  AppIcon,
  Avatar,
  HeaderIconButton,
  MetricCard,
  ScreenFrame,
  SectionHeader,
  Surface,
} from '@/components/finance-ui';
import { AssetImages, Colors } from '@/constants/finance';

export default function HomeScreen() {
  return (
    <ScreenFrame contentStyle={styles.content}>
      <View style={styles.topBar}>
        <View style={styles.brandWrap}>
          <Text style={styles.brand}>THORNE & LEDGER</Text>
          <Text style={styles.membership}>PRIVATE INVESTMENT PLATFORM</Text>
        </View>
        <View style={styles.topActions}>
          <HeaderIconButton name="bell" badge onPress={() => router.push('/notifications')} />
          <Avatar size={36} />
        </View>
      </View>

      <View style={styles.greeting}>
        <Text style={styles.greetingOverline}>GOOD MORNING</Text>
        <Text style={styles.name}>Marcus Thompson</Text>
        <Text style={styles.memberNote}>3 years remaining · ahead of contribution target</Text>
      </View>

      <View style={styles.metrics}>
        <MetricCard
          title="TARGET RENTAL INCOME"
          note="Portfolio income goal"
          amount="£24,000"
          suffix="/mo"
          progress="£13.6k earned"
          tone="blue"
          icon="rental"
          onPress={() => router.push('/(tabs)/snapshot')}
        />
        <MetricCard
          title="TARGET STOCK INCOME"
          note="Dividend growth goal"
          amount="£9,600"
          suffix="/mo"
          progress="£5.4k earned"
          tone="gold"
          icon="stocks"
          onPress={() => router.push('/(tabs)/snapshot')}
        />
      </View>

      <View style={styles.quickActions}>
        <ActionButton
          label="Opportunities"
          icon="building"
          onPress={() => router.push('/(tabs)/opportunities')}
        />
        <ActionButton
          label="Insights"
          icon="insights"
          onPress={() => router.push('/(tabs)/insights')}
        />
      </View>

      <Surface style={styles.investmentCard}>
        <View style={styles.investmentHead}>
          <View>
            <Text style={styles.cardEyebrow}>TOTAL INVESTMENTS</Text>
            <Text style={styles.cardSubtle}>Your portfolio at a glance</Text>
          </View>
          <View style={styles.totalIcon}>
            <AppIcon name="briefcase" color={Colors.blue} size={17} />
          </View>
        </View>
        <Text style={styles.totalAmount}>£627,400</Text>
        <View style={styles.investmentStats}>
          <View style={styles.investmentStat}>
            <Text style={styles.cardEyebrow}>PROPERTIES</Text>
            <Text style={styles.statValue}>4</Text>
          </View>
          <View style={styles.investmentStat}>
            <Text style={styles.cardEyebrow}>CURRENT RETURN</Text>
            <Text style={[styles.statValue, { color: Colors.green }]}>6.1%</Text>
          </View>
          <Pressable
            accessibilityRole="button"
            style={styles.snapshotButton}
            onPress={() => router.push('/(tabs)/snapshot')}>
            <Text style={styles.snapshotButtonText}>View snapshot</Text>
            <AppIcon name="arrow" color={Colors.blue} size={14} />
          </Pressable>
        </View>
      </Surface>

      <View>
        <SectionHeader
          title="Latest opportunity"
          action="View all"
          onAction={() => router.push('/(tabs)/opportunities')}
        />
        <Pressable
          accessibilityRole="button"
          onPress={() => router.push('/(tabs)/opportunities')}
          style={styles.opportunityCard}>
          <Image
            source={{ uri: AssetImages.property }}
            contentFit="cover"
            style={StyleSheet.absoluteFill}
            accessibilityLabel="Contemporary residential property"
          />
          <View style={styles.imageShade} />
          <View style={styles.openBadge}>
            <Text style={styles.openBadgeText}>OPEN</Text>
          </View>
          <View style={styles.opportunityDetails}>
            <Text style={styles.opportunityOverline}>RESIDENTIAL PORTFOLIO</Text>
            <Text style={styles.opportunityName}>Manchester Residential Portfolio</Text>
            <View style={styles.opportunityStats}>
              <View>
                <Text style={styles.opportunityLabel}>TARGET YIELD</Text>
                <Text style={styles.opportunityValue}>6.2%</Text>
              </View>
              <View style={styles.alignEnd}>
                <Text style={styles.opportunityLabel}>MIN. INVESTMENT</Text>
                <Text style={styles.opportunityValue}>£50,000</Text>
              </View>
            </View>
          </View>
        </Pressable>
      </View>

      <View>
        <SectionHeader
          title="Private intelligence"
          action="See all"
          onAction={() => router.push('/(tabs)/insights')}
        />
        <Pressable
          accessibilityRole="button"
          onPress={() => router.push('/(tabs)/insights')}
          style={styles.intelligenceCard}>
          <Image
            source={{ uri: AssetImages.manchester }}
            contentFit="cover"
            style={styles.intelligenceImage}
            accessibilityLabel="Manchester city at dusk"
          />
          <View style={styles.intelligenceCopy}>
            <Text style={styles.intelligenceTag}>MARKET INSIGHT</Text>
            <Text style={styles.intelligenceTitle}>
              UK Residential Yields: Why the North Continues to Outperform
            </Text>
            <Text style={styles.intelligenceText}>
              Rental demand in Manchester, Leeds and Liverpool is sustaining yields above 5.5% as
              southern markets compress.
            </Text>
            <Text style={styles.readTime}>◷ 5 min read</Text>
          </View>
        </Pressable>
      </View>
    </ScreenFrame>
  );
}

const styles = StyleSheet.create({
  content: {
    gap: 19,
    paddingTop: 8,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  brandWrap: {
    gap: 4,
  },
  brand: {
    color: Colors.text,
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1.6,
  },
  membership: {
    color: Colors.faint,
    fontSize: 7,
    letterSpacing: 1,
  },
  topActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  greeting: {
    gap: 5,
  },
  greetingOverline: {
    color: Colors.faint,
    fontSize: 9,
    letterSpacing: 0.8,
  },
  name: {
    color: Colors.text,
    fontSize: 23,
    fontWeight: '300',
    letterSpacing: -0.45,
  },
  memberNote: {
    color: Colors.muted,
    fontSize: 10,
  },
  metrics: {
    gap: 10,
  },
  quickActions: {
    flexDirection: 'row',
    gap: 9,
    marginTop: -7,
  },
  investmentCard: {
    padding: 17,
  },
  investmentHead: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cardEyebrow: {
    color: Colors.muted,
    fontSize: 8,
    letterSpacing: 0.65,
    fontWeight: '600',
  },
  cardSubtle: {
    color: Colors.faint,
    fontSize: 9,
    marginTop: 3,
  },
  totalIcon: {
    height: 30,
    width: 30,
    borderRadius: 9,
    backgroundColor: Colors.blueDeep,
    alignItems: 'center',
    justifyContent: 'center',
  },
  totalAmount: {
    color: Colors.text,
    fontSize: 31,
    fontWeight: '300',
    letterSpacing: -0.8,
    marginTop: 10,
    marginBottom: 13,
  },
  investmentStats: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    borderTopColor: Colors.border,
    borderTopWidth: 1,
    paddingTop: 12,
    gap: 25,
  },
  investmentStat: {
    gap: 5,
  },
  statValue: {
    color: Colors.blue,
    fontSize: 13,
    fontWeight: '600',
  },
  snapshotButton: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    gap: 7,
    paddingBottom: 1,
  },
  snapshotButtonText: {
    color: Colors.blue,
    fontSize: 10,
  },
  opportunityCard: {
    height: 202,
    overflow: 'hidden',
    borderRadius: 18,
    borderColor: Colors.border,
    borderWidth: 1,
    backgroundColor: Colors.surface,
  },
  imageShade: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(0,0,0,0.27)',
  },
  openBadge: {
    position: 'absolute',
    top: 12,
    right: 12,
    paddingHorizontal: 9,
    paddingVertical: 5,
    backgroundColor: 'rgba(8,10,12,0.8)',
    borderRadius: 7,
    borderColor: '#D9A95E80',
    borderWidth: 1,
  },
  openBadgeText: {
    color: Colors.gold,
    fontSize: 8,
    fontWeight: '700',
    letterSpacing: 0.8,
  },
  opportunityDetails: {
    position: 'absolute',
    left: 14,
    right: 14,
    bottom: 13,
    gap: 5,
  },
  opportunityOverline: {
    color: '#D3DBDF',
    fontSize: 8,
    letterSpacing: 0.7,
  },
  opportunityName: {
    color: Colors.text,
    fontSize: 13,
    fontWeight: '600',
  },
  opportunityStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopColor: '#FFFFFF35',
    borderTopWidth: 1,
    paddingTop: 8,
    marginTop: 3,
  },
  alignEnd: {
    alignItems: 'flex-end',
  },
  opportunityLabel: {
    color: '#C4CDD1',
    fontSize: 7,
    letterSpacing: 0.5,
  },
  opportunityValue: {
    color: Colors.text,
    fontSize: 11,
    fontWeight: '600',
    marginTop: 2,
  },
  intelligenceCard: {
    backgroundColor: Colors.surface,
    borderColor: Colors.border,
    borderWidth: 1,
    borderRadius: 18,
    overflow: 'hidden',
  },
  intelligenceImage: {
    height: 122,
    width: '100%',
  },
  intelligenceCopy: {
    padding: 14,
    gap: 7,
  },
  intelligenceTag: {
    color: Colors.gold,
    fontSize: 8,
    letterSpacing: 0.8,
    fontWeight: '600',
  },
  intelligenceTitle: {
    color: Colors.text,
    fontSize: 13,
    fontWeight: '600',
    lineHeight: 19,
  },
  intelligenceText: {
    color: Colors.muted,
    fontSize: 10,
    lineHeight: 15,
  },
  readTime: {
    color: Colors.faint,
    fontSize: 9,
    marginTop: 1,
  },
});
