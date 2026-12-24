import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';

import { AppIcon, PageHeader, ScreenFrame, Surface } from '@/components/finance-ui';
import { Colors, type IconName } from '@/constants/finance';

type DocumentItem = {
  title: string;
  date: string;
  icon: IconName;
  status: 'available' | 'verified' | 'pending';
};

const GROUPS: { title: string; documents: DocumentItem[] }[] = [
  {
    title: 'LEGAL',
    documents: [
      { title: 'Terms & Conditions', date: '12 May 2024', icon: 'document', status: 'available' },
      { title: 'Privacy Policy', date: '12 May 2024', icon: 'shield', status: 'available' },
      { title: 'Investment Agreement', date: '12 May 2024', icon: 'briefcase', status: 'available' },
    ],
  },
  {
    title: 'VERIFICATION',
    documents: [
      { title: 'Identity Verification', date: '15 May 2024', icon: 'identity', status: 'verified' },
      { title: 'Proof of Address', date: '15 May 2024', icon: 'identity', status: 'verified' },
      { title: 'Financial Background', date: '15 May 2024', icon: 'briefcase', status: 'verified' },
    ],
  },
  {
    title: 'STATEMENTS',
    documents: [
      { title: 'Year 1 Statement (2024)', date: '31 Dec 2024', icon: 'calendar', status: 'pending' },
      {
        title: 'Manchester Residential Q1 Report',
        date: '30 Mar 2024',
        icon: 'building',
        status: 'pending',
      },
      { title: 'Investment Summary', date: '21 May 2024', icon: 'briefcase', status: 'pending' },
    ],
  },
];

export default function DocumentsScreen() {
  return (
    <ScreenFrame contentStyle={styles.content}>
      <PageHeader title="Documents" subtitle="Your agreements, verification and statements" />
      {GROUPS.map((group) => (
        <View key={group.title} style={styles.group}>
          <Text style={styles.groupTitle}>{group.title}</Text>
          <View style={styles.documents}>
            {group.documents.map((document) => (
              <DocumentRow key={document.title} document={document} />
            ))}
          </View>
        </View>
      ))}
    </ScreenFrame>
  );
}

function DocumentRow({ document }: { document: DocumentItem }) {
  const verified = document.status === 'verified';
  const pending = document.status === 'pending';
  const tone = verified ? Colors.green : pending ? Colors.gold : Colors.blue;

  return (
    <Surface style={styles.document}>
      <View style={[styles.documentIcon, { backgroundColor: `${tone}20` }]}>
        <AppIcon name={document.icon} color={tone} size={14} />
      </View>
      <View style={styles.documentCopy}>
        <Text style={styles.documentTitle}>{document.title}</Text>
        <Text style={styles.documentDate}>{document.date}</Text>
      </View>
      {verified ? (
        <View style={[styles.statusIcon, { backgroundColor: Colors.greenDeep }]}>
          <AppIcon name="check" color={Colors.green} size={12} />
        </View>
      ) : (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`${pending ? 'View status for' : 'Download'} ${document.title}`}
          onPress={() =>
            Alert.alert(
              pending ? 'Statement status' : 'Document download',
              pending
                ? 'This statement will be available in your documents when it has been issued.'
                : 'Document downloads are not connected in this preview.',
            )
          }
          style={[styles.statusIcon, { backgroundColor: pending ? Colors.goldDeep : Colors.blueDeep }]}>
          <AppIcon
            name={pending ? 'clock' : 'download'}
            color={pending ? Colors.gold : Colors.blue}
            size={12}
          />
        </Pressable>
      )}
    </Surface>
  );
}

const styles = StyleSheet.create({
  content: { gap: 19 },
  group: { gap: 9 },
  groupTitle: { color: Colors.faint, fontSize: 8, letterSpacing: 1, fontWeight: '600' },
  documents: { gap: 7 },
  document: {
    minHeight: 53,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 11,
    paddingVertical: 9,
    borderRadius: 14,
  },
  documentIcon: {
    width: 31,
    height: 31,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  documentCopy: { flex: 1, gap: 4 },
  documentTitle: { color: Colors.text, fontSize: 9, fontWeight: '500' },
  documentDate: { color: Colors.faint, fontSize: 8 },
  statusIcon: {
    width: 22,
    height: 22,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
