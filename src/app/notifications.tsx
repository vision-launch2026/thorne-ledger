import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { AppIcon, PageHeader, ScreenFrame, Surface } from '@/components/finance-ui';
import { Colors, type IconName } from '@/constants/finance';

type NotificationCategory =
  | 'Opportunity'
  | 'Market Insight'
  | 'Portfolio Milestone'
  | 'Account Update'
  | 'Investment Window Closing';

type NotificationItem = {
  id: string;
  category: NotificationCategory;
  title: string;
  description: string;
  time: string;
  unread: boolean;
};

const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'opportunity',
    category: 'Opportunity',
    title: 'New Opportunity Available',
    description: 'Bristol Mixed-Use Build has opened for investment.',
    time: '2 hours ago',
    unread: true,
  },
  {
    id: 'insight',
    category: 'Market Insight',
    title: 'Market Insight Published',
    description: 'UK Residential Yields report is ready to read.',
    time: 'Today · 09:15',
    unread: true,
  },
  {
    id: 'milestone',
    category: 'Portfolio Milestone',
    title: 'Portfolio Milestone Reached',
    description: 'Your investments have reached £600,000 in total value.',
    time: 'Yesterday',
    unread: false,
  },
  {
    id: 'account',
    category: 'Account Update',
    title: 'Account Update',
    description: 'Your annual tax documents are now available.',
    time: '18 May 2024',
    unread: false,
  },
  {
    id: 'closing',
    category: 'Investment Window Closing',
    title: 'Investment Window Closing',
    description: 'The Northern Residential Fund closes in 48 hours.',
    time: '17 May 2024',
    unread: false,
  },
];

const CATEGORY_ICONS: Record<NotificationCategory, IconName> = {
  Opportunity: 'building',
  'Market Insight': 'market',
  'Portfolio Milestone': 'milestone',
  'Account Update': 'account',
  'Investment Window Closing': 'clock',
};

const CATEGORY_TONES: Record<NotificationCategory, string> = {
  Opportunity: Colors.gold,
  'Market Insight': Colors.blue,
  'Portfolio Milestone': Colors.green,
  'Account Update': Colors.muted,
  'Investment Window Closing': Colors.gold,
};

export default function NotificationsScreen() {
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const unreadCount = notifications.filter((item) => item.unread).length;

  function markAllAsRead() {
    setNotifications((current) => current.map((item) => ({ ...item, unread: false })));
  }

  function markAsRead(id: string) {
    setNotifications((current) =>
      current.map((item) => (item.id === id ? { ...item, unread: false } : item)),
    );
  }

  return (
    <ScreenFrame contentStyle={styles.content}>
      <PageHeader title="Notifications" subtitle={`${unreadCount} unread`} />
      {unreadCount > 0 ? (
        <Pressable accessibilityRole="button" onPress={markAllAsRead} style={styles.markAll}>
          <Text style={styles.markAllText}>Mark all as read</Text>
        </Pressable>
      ) : null}
      <View style={styles.list}>
        {notifications.map((item) => (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`${item.unread ? 'Unread: ' : ''}${item.title}`}
            key={item.id}
            onPress={() => markAsRead(item.id)}>
            <Surface
              style={[
                styles.notification,
                item.unread && styles.unreadNotification,
                item.category === 'Opportunity' && item.unread && styles.highlighted,
              ]}>
              <View
                style={[
                  styles.categoryIcon,
                  { backgroundColor: `${CATEGORY_TONES[item.category]}20` },
                ]}>
                <AppIcon
                  name={CATEGORY_ICONS[item.category]}
                  color={CATEGORY_TONES[item.category]}
                  size={15}
                />
              </View>
              <View style={styles.copy}>
                <View style={styles.titleRow}>
                  <Text style={styles.title}>{item.title}</Text>
                  {item.unread ? <View style={styles.unreadDot} /> : null}
                </View>
                <Text style={styles.description}>{item.description}</Text>
                <Text style={styles.time}>{item.time}</Text>
              </View>
            </Surface>
          </Pressable>
        ))}
      </View>
    </ScreenFrame>
  );
}

const styles = StyleSheet.create({
  content: { gap: 14 },
  markAll: { alignSelf: 'flex-end', marginTop: -7 },
  markAllText: { color: Colors.blue, fontSize: 10, fontWeight: '500' },
  list: { gap: 9 },
  notification: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 11,
    padding: 13,
    borderRadius: 15,
  },
  unreadNotification: { borderColor: '#34404A', backgroundColor: '#14191D' },
  highlighted: { backgroundColor: '#242017', borderColor: '#3A3222' },
  categoryIcon: {
    width: 31,
    height: 31,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  copy: { flex: 1, gap: 5 },
  titleRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 7 },
  title: { color: Colors.text, fontSize: 10, fontWeight: '600', flex: 1 },
  unreadDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: Colors.blue },
  description: { color: Colors.muted, fontSize: 9, lineHeight: 14 },
  time: { color: Colors.faint, fontSize: 8 },
});
