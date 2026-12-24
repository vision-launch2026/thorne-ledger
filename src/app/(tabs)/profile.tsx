import { router } from 'expo-router';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';

import {
  AppIcon,
  Avatar,
  PageHeader,
  ScreenFrame,
  Surface,
} from '@/components/finance-ui';
import { Colors, type IconName } from '@/constants/finance';

const ACCOUNT_LINKS: { title: string; icon: IconName; route?: '/settings' | '/documents' | '/help' }[] = [
  { title: 'My Profile', icon: 'profile' },
  { title: 'Settings', icon: 'settings', route: '/settings' },
  { title: 'Documents', icon: 'document', route: '/documents' },
  { title: 'Help & Support', icon: 'help', route: '/help' },
  { title: 'Privacy & Security', icon: 'shield', route: '/settings' },
];

export default function ProfileScreen() {
  return (
    <ScreenFrame contentStyle={styles.content}>
      <PageHeader title="Account" subtitle="Your account and preferences" showBack={false} />

      <Surface style={styles.summary}>
        <Avatar size={44} />
        <View style={styles.summaryCopy}>
          <Text style={styles.name}>Marcus Thompson</Text>
          <Text style={styles.role}>Private client · Member since 2021</Text>
          <Text style={styles.status}>VERIFIED ACCOUNT</Text>
        </View>
      </Surface>

      <Surface style={styles.linkList}>
        {ACCOUNT_LINKS.map((item, index) => (
          <View key={item.title}>
            <Pressable
              accessibilityRole="button"
              onPress={() =>
                item.route
                  ? router.push(item.route)
                  : Alert.alert('My Profile', 'Your profile is managed by your private client team.')
              }
              style={styles.linkRow}>
              <View style={styles.linkIcon}>
                <AppIcon name={item.icon} color={Colors.blue} size={15} />
              </View>
              <Text style={styles.linkTitle}>{item.title}</Text>
              <AppIcon name="chevron" color={Colors.faint} size={15} />
            </Pressable>
            {index < ACCOUNT_LINKS.length - 1 ? <View style={styles.separator} /> : null}
          </View>
        ))}
      </Surface>

      <Pressable
        accessibilityRole="button"
        onPress={() =>
          Alert.alert('Log out', 'You are viewing a design preview; sign-out is not connected.', [
            { text: 'Close', style: 'cancel' },
          ])
        }
        style={styles.logout}>
        <AppIcon name="logout" color={Colors.red} size={16} />
        <Text style={styles.logoutText}>Log Out</Text>
      </Pressable>

      <Text style={styles.footer}>Thorne & Ledger · v1.2.4</Text>
    </ScreenFrame>
  );
}

const styles = StyleSheet.create({
  content: { gap: 18 },
  summary: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 15,
    backgroundColor: '#111A21',
    borderColor: '#243541',
  },
  summaryCopy: { flex: 1, gap: 5 },
  name: { color: Colors.text, fontSize: 12, fontWeight: '600' },
  role: { color: Colors.muted, fontSize: 9 },
  status: { color: Colors.green, fontSize: 7, letterSpacing: 0.7, fontWeight: '700' },
  linkList: { paddingVertical: 3, paddingHorizontal: 13 },
  linkRow: { minHeight: 49, flexDirection: 'row', alignItems: 'center', gap: 11 },
  linkIcon: {
    width: 28,
    height: 28,
    borderRadius: 9,
    backgroundColor: Colors.blueDeep,
    alignItems: 'center',
    justifyContent: 'center',
  },
  linkTitle: { flex: 1, color: Colors.text, fontSize: 10, fontWeight: '500' },
  separator: { height: 1, backgroundColor: Colors.border, marginLeft: 39 },
  logout: {
    minHeight: 48,
    borderRadius: 13,
    borderColor: '#432426',
    borderWidth: 1,
    backgroundColor: '#1C1113',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
  },
  logoutText: { color: Colors.red, fontSize: 10, fontWeight: '600' },
  footer: { textAlign: 'center', color: Colors.faint, fontSize: 8, marginTop: 1 },
});
