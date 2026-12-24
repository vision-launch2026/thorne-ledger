import { Image } from 'expo-image';
import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { AppIcon, PageHeader, ScreenFrame, Surface } from '@/components/finance-ui';
import { AssetImages, Colors } from '@/constants/finance';

const opportunities = [
  {
    title: 'Manchester Residential Portfolio',
    subtitle: 'Residential · Manchester',
    yield: '6.2%',
    minimum: '£50,000',
    image: AssetImages.property,
    status: 'OPEN',
  },
  {
    title: 'Northern Cities Growth Fund',
    subtitle: 'Mixed residential · Leeds',
    yield: '5.8%',
    minimum: '£25,000',
    image: AssetImages.manchester,
    status: 'COMING SOON',
  },
];

export default function OpportunitiesScreen() {
  return (
    <ScreenFrame contentStyle={styles.content}>
      <PageHeader
        title="Opportunities"
        subtitle="Curated investments for your portfolio"
        showBack={false}
      />
      <View style={styles.intro}>
        <Text style={styles.introTitle}>Invest with confidence.</Text>
        <Text style={styles.introBody}>
          Explore carefully selected opportunities aligned to your long-term income goals.
        </Text>
      </View>
      {opportunities.map((item) => (
        <Pressable key={item.title} accessibilityRole="button" style={styles.card}>
          <Image source={{ uri: item.image }} contentFit="cover" style={styles.image} />
          <View style={styles.cardCopy}>
            <View style={styles.topLine}>
              <Text style={styles.category}>RESIDENTIAL PORTFOLIO</Text>
              <View style={styles.status}>
                <Text style={styles.statusText}>{item.status}</Text>
              </View>
            </View>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.subtitle}>{item.subtitle}</Text>
            <View style={styles.divider} />
            <View style={styles.figures}>
              <Figure label="TARGET YIELD" value={item.yield} />
              <Figure label="MIN. INVESTMENT" value={item.minimum} />
              <AppIcon name="arrow" color={Colors.blue} size={16} />
            </View>
          </View>
        </Pressable>
      ))}
      <Surface style={styles.advisor}>
        <View style={styles.advisorIcon}>
          <AppIcon name="help" color={Colors.blue} size={17} />
        </View>
        <View style={styles.advisorCopy}>
          <Text style={styles.advisorTitle}>Looking for something specific?</Text>
          <Text style={styles.advisorText}>Speak with your private client team.</Text>
        </View>
        <Pressable accessibilityRole="button" onPress={() => router.push('/help')}>
          <AppIcon name="chevron" color={Colors.muted} size={17} />
        </Pressable>
      </Surface>
    </ScreenFrame>
  );
}

function Figure({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.figure}>
      <Text style={styles.figureLabel}>{label}</Text>
      <Text style={styles.figureValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  content: { gap: 16 },
  intro: { gap: 6, marginBottom: 1 },
  introTitle: { color: Colors.text, fontSize: 19, fontWeight: '400' },
  introBody: { color: Colors.muted, fontSize: 11, lineHeight: 17 },
  card: {
    overflow: 'hidden',
    backgroundColor: Colors.surface,
    borderColor: Colors.border,
    borderWidth: 1,
    borderRadius: 18,
  },
  image: { height: 165, width: '100%' },
  cardCopy: { padding: 14, gap: 7 },
  topLine: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  category: { color: Colors.muted, fontSize: 8, letterSpacing: 0.7 },
  status: {
    borderColor: '#D9A95E65',
    borderWidth: 1,
    borderRadius: 7,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  statusText: { color: Colors.gold, fontSize: 7, letterSpacing: 0.5, fontWeight: '700' },
  title: { color: Colors.text, fontSize: 13, fontWeight: '600' },
  subtitle: { color: Colors.muted, fontSize: 9 },
  divider: { height: 1, backgroundColor: Colors.border, marginTop: 3 },
  figures: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  figure: { gap: 4 },
  figureLabel: { color: Colors.faint, fontSize: 7, letterSpacing: 0.5 },
  figureValue: { color: Colors.text, fontSize: 11, fontWeight: '600' },
  advisor: { flexDirection: 'row', alignItems: 'center', gap: 11, padding: 13 },
  advisorIcon: {
    height: 32,
    width: 32,
    borderRadius: 10,
    backgroundColor: Colors.blueDeep,
    alignItems: 'center',
    justifyContent: 'center',
  },
  advisorCopy: { flex: 1, gap: 4 },
  advisorTitle: { color: Colors.text, fontSize: 10, fontWeight: '600' },
  advisorText: { color: Colors.muted, fontSize: 9 },
});
