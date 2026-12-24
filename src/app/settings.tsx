import { useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';

import { AppIcon, PageHeader, ScreenFrame, Surface } from '@/components/finance-ui';
import { Colors } from '@/constants/finance';

type ToggleKey =
  | 'email'
  | 'push'
  | 'opportunities'
  | 'biometrics'
  | 'sharing'
  | 'analytics'
  | 'marketing';

const INITIAL_TOGGLES: Record<ToggleKey, boolean> = {
  email: true,
  push: true,
  opportunities: true,
  biometrics: true,
  sharing: true,
  analytics: false,
  marketing: false,
};

export default function SettingsScreen() {
  const [toggles, setToggles] = useState(INITIAL_TOGGLES);
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);

  function toggle(key: ToggleKey) {
    setToggles((current) => ({ ...current, [key]: !current[key] }));
  }

  return (
    <ScreenFrame contentStyle={styles.content}>
      <PageHeader title="Settings" subtitle="Manage your preferences and account security" />

      <SettingsGroup title="NOTIFICATIONS">
        <ToggleRow label="Email notifications" value={toggles.email} onPress={() => toggle('email')} />
        <ToggleRow label="Push notifications" value={toggles.push} onPress={() => toggle('push')} />
        <ToggleRow
          label="Opportunity alerts"
          value={toggles.opportunities}
          onPress={() => toggle('opportunities')}
          last
        />
      </SettingsGroup>

      <SettingsGroup title="ACCOUNT">
        <Pressable
          accessibilityRole="switch"
          accessibilityState={{ checked: twoFactorEnabled }}
          onPress={() => setTwoFactorEnabled((enabled) => !enabled)}
          style={styles.preferenceRow}>
          <View style={styles.rowCopy}>
            <Text style={styles.rowTitle}>Two-factor authentication</Text>
            <Text style={styles.rowSubtle}>Add an extra layer of account security</Text>
          </View>
          <Text style={[styles.textAction, twoFactorEnabled && styles.enabledAction]}>
            {twoFactorEnabled ? 'Enabled' : 'Enable'}
          </Text>
        </Pressable>
        <View style={styles.separator} />
        <ToggleRow
          label="Biometric login"
          value={toggles.biometrics}
          onPress={() => toggle('biometrics')}
        />
        <View style={styles.separator} />
        <Pressable
          accessibilityRole="button"
          onPress={() =>
            Alert.alert('Session timeout', 'Your app locks after 30 minutes of inactivity.')
          }
          style={[styles.preferenceRow, styles.lastRow]}>
          <Text style={styles.rowTitle}>Session timeout</Text>
          <Text style={styles.textAction}>30 mins</Text>
        </Pressable>
      </SettingsGroup>

      <SettingsGroup title="PRIVACY">
        <ToggleRow label="Data sharing" value={toggles.sharing} onPress={() => toggle('sharing')} />
        <ToggleRow label="Analytics" value={toggles.analytics} onPress={() => toggle('analytics')} />
        <ToggleRow
          label="Marketing communications"
          value={toggles.marketing}
          onPress={() => toggle('marketing')}
          last
        />
      </SettingsGroup>

      <SettingsGroup title="APP">
        <PreferenceRow label="App version" value="v1.2.4" />
        <View style={styles.separator} />
        <Pressable
          accessibilityRole="button"
          onPress={() => Alert.alert('You’re up to date', 'You have the latest version of the app.')}
          style={[styles.preferenceRow, styles.lastRow]}>
          <Text style={styles.rowTitle}>Check for updates</Text>
          <Text style={styles.textAction}>Latest</Text>
        </Pressable>
      </SettingsGroup>
    </ScreenFrame>
  );
}

function SettingsGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View style={styles.group}>
      <Text style={styles.groupLabel}>{title}</Text>
      <Surface style={styles.groupCard}>{children}</Surface>
    </View>
  );
}

function ToggleRow({
  label,
  value,
  onPress,
  last = false,
}: {
  label: string;
  value: boolean;
  onPress: () => void;
  last?: boolean;
}) {
  return (
    <View>
      <Pressable
        accessibilityRole="switch"
        accessibilityState={{ checked: value }}
        onPress={onPress}
        style={[styles.preferenceRow, !last && styles.toggledRow]}>
        <Text style={styles.rowTitle}>{label}</Text>
        <View style={[styles.switchTrack, value && styles.switchTrackOn]}>
          <View style={[styles.switchThumb, value && styles.switchThumbOn]} />
        </View>
      </Pressable>
      {!last ? <View style={styles.separator} /> : null}
    </View>
  );
}

function PreferenceRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={[styles.preferenceRow, styles.lastRow]}>
      <Text style={styles.rowTitle}>{label}</Text>
      <View style={styles.versionValue}>
        <Text style={styles.textAction}>{value}</Text>
        <AppIcon name="chevron" color={Colors.faint} size={14} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  content: { gap: 17 },
  group: { gap: 8 },
  groupLabel: { color: Colors.faint, fontSize: 8, letterSpacing: 1, fontWeight: '600' },
  groupCard: { paddingHorizontal: 13, paddingVertical: 2 },
  preferenceRow: {
    minHeight: 43,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  toggledRow: { minHeight: 43 },
  lastRow: { minHeight: 42 },
  rowCopy: { flex: 1, gap: 3 },
  rowTitle: { color: Colors.text, fontSize: 9, fontWeight: '500' },
  rowSubtle: { color: Colors.faint, fontSize: 8 },
  separator: { height: 1, backgroundColor: Colors.border },
  switchTrack: {
    width: 30,
    height: 17,
    borderRadius: 10,
    backgroundColor: '#2A2F33',
    justifyContent: 'center',
    paddingHorizontal: 2,
  },
  switchTrackOn: { backgroundColor: '#426988' },
  switchThumb: { height: 13, width: 13, borderRadius: 7, backgroundColor: '#D5D9DB' },
  switchThumbOn: { backgroundColor: '#A8D9FA', alignSelf: 'flex-end' },
  textAction: { color: Colors.blue, fontSize: 9, fontWeight: '500' },
  enabledAction: { color: Colors.green },
  versionValue: { flexDirection: 'row', alignItems: 'center', gap: 8 },
});
