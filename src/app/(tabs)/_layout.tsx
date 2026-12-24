import { Tabs } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { AppIcon } from '@/components/finance-ui';
import { Colors, type IconName } from '@/constants/finance';

const TAB_ICONS: Record<string, IconName> = {
  index: 'home',
  snapshot: 'snapshot',
  opportunities: 'opportunities',
  insights: 'insights',
  profile: 'profile',
};

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: Colors.blue,
        tabBarInactiveTintColor: Colors.faint,
        tabBarStyle: styles.tabBar,
        tabBarLabelStyle: styles.tabLabel,
        tabBarIcon: ({ focused }) => (
          <View style={styles.iconWrap}>
            <AppIcon
              name={TAB_ICONS[route.name]}
              color={focused ? Colors.blue : Colors.faint}
              size={17}
            />
          </View>
        ),
        sceneStyle: { backgroundColor: Colors.background },
      })}>
      <Tabs.Screen name="index" options={{ title: 'Home' }} />
      <Tabs.Screen name="snapshot" options={{ title: 'Snapshot' }} />
      <Tabs.Screen name="opportunities" options={{ title: 'Opportunities' }} />
      <Tabs.Screen name="insights" options={{ title: 'Insights' }} />
      <Tabs.Screen name="profile" options={{ title: 'Profile' }} />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: '#0B0D0F',
    borderTopColor: Colors.border,
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingTop: 6,
    paddingBottom: 4,
    height: 62,
  },
  tabLabel: {
    fontSize: 9,
    fontWeight: '500',
  },
  iconWrap: {
    height: 19,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
