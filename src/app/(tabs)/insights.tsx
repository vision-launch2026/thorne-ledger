import { Image } from 'expo-image';
import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { PageHeader, ScreenFrame, Surface } from '@/components/finance-ui';
import { AssetImages, Colors } from '@/constants/finance';

const insights = [
  {
    category: 'MARKET INSIGHT',
    title: 'UK Residential Yields: Why the North Continues to Outperform',
    excerpt:
      'Rental demand in Manchester, Leeds and Liverpool is sustaining yields above 5.5% as southern markets compress.',
    image: AssetImages.manchester,
    read: '5 min read',
  },
  {
    category: 'PORTFOLIO STRATEGY',
    title: 'Building dependable income through diversification',
    excerpt:
      'A balanced mix of property and dividend investments can help create a more resilient income strategy.',
    image: AssetImages.city,
    read: '4 min read',
  },
];

export default function InsightsScreen() {
  return (
    <ScreenFrame contentStyle={styles.content}>
      <PageHeader
        title="Private intelligence"
        subtitle="Research and insight, selected for you"
        showBack={false}
      />
      <View style={styles.heading}>
        <Text style={styles.headingTitle}>Knowledge for what&apos;s next.</Text>
        <Text style={styles.headingCopy}>
          Independent perspectives to support your investment decisions.
        </Text>
      </View>
      {insights.map((item) => (
        <Pressable key={item.title} accessibilityRole="button">
          <Surface style={styles.article}>
            <Image source={{ uri: item.image }} contentFit="cover" style={styles.image} />
            <View style={styles.articleCopy}>
              <Text style={styles.category}>{item.category}</Text>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.excerpt}>{item.excerpt}</Text>
              <View style={styles.readRow}>
                <Text style={styles.readTime}>{item.read}</Text>
                <Text style={styles.readLink}>Read insight →</Text>
              </View>
            </View>
          </Surface>
        </Pressable>
      ))}
      <Surface style={styles.research}>
        <Text style={styles.category}>YOUR PRIVATE RESEARCH</Text>
        <Text style={styles.researchTitle}>A clearer view of your market.</Text>
        <Text style={styles.excerpt}>
          Your relationship team can help you explore the latest research tailored to your portfolio.
        </Text>
        <Pressable accessibilityRole="button" onPress={() => router.push('/help')}>
          <Text style={styles.readLink}>Speak to your team →</Text>
        </Pressable>
      </Surface>
    </ScreenFrame>
  );
}

const styles = StyleSheet.create({
  content: { gap: 16 },
  heading: { gap: 5 },
  headingTitle: { color: Colors.text, fontSize: 19, fontWeight: '400' },
  headingCopy: { color: Colors.muted, fontSize: 11, lineHeight: 17 },
  article: { padding: 0, overflow: 'hidden' },
  image: { height: 158, width: '100%' },
  articleCopy: { padding: 15, gap: 8 },
  category: { color: Colors.gold, fontSize: 8, letterSpacing: 0.8, fontWeight: '600' },
  title: { color: Colors.text, fontSize: 14, fontWeight: '600', lineHeight: 20 },
  excerpt: { color: Colors.muted, fontSize: 10, lineHeight: 16 },
  readRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 3,
  },
  readTime: { color: Colors.faint, fontSize: 9 },
  readLink: { color: Colors.blue, fontSize: 10, fontWeight: '500', marginTop: 4 },
  research: { gap: 9 },
  researchTitle: { color: Colors.text, fontSize: 15, fontWeight: '500' },
});
