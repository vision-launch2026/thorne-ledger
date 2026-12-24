export const Colors = {
  background: '#080A0C',
  surface: '#101316',
  elevated: '#15191D',
  border: '#20262B',
  text: '#F3F4F4',
  muted: '#858E95',
  faint: '#5D666D',
  blue: '#78B9E8',
  blueDeep: '#193147',
  gold: '#D9A95E',
  goldDeep: '#35291A',
  green: '#75C58A',
  greenDeep: '#192D21',
  red: '#E4807C',
} as const;

export const AssetImages = {
  avatar:
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=160&q=85',
  manchester:
    'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1100&q=85',
  property:
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1100&q=85',
  city:
    'https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1100&q=85',
} as const;

export type IconName =
  | 'home'
  | 'snapshot'
  | 'opportunities'
  | 'insights'
  | 'profile'
  | 'bell'
  | 'back'
  | 'arrow'
  | 'chevron'
  | 'close'
  | 'rental'
  | 'stocks'
  | 'building'
  | 'trend'
  | 'sparkle'
  | 'briefcase'
  | 'settings'
  | 'document'
  | 'help'
  | 'shield'
  | 'logout'
  | 'mail'
  | 'phone'
  | 'check'
  | 'download'
  | 'clock'
  | 'identity'
  | 'market'
  | 'milestone'
  | 'account'
  | 'lock'
  | 'eye'
  | 'refresh'
  | 'calendar'
  | 'external';

export const IconNames = {
  home: { ios: 'house.fill', android: 'home', web: 'home' },
  snapshot: { ios: 'square.grid.2x2.fill', android: 'dashboard', web: 'dashboard' },
  opportunities: { ios: 'building.2.fill', android: 'domain', web: 'domain' },
  insights: { ios: 'chart.bar.fill', android: 'bar_chart', web: 'bar_chart' },
  profile: { ios: 'person.crop.circle.fill', android: 'account_circle', web: 'account_circle' },
  bell: { ios: 'bell.fill', android: 'notifications', web: 'notifications' },
  back: { ios: 'chevron.left', android: 'arrow_back', web: 'arrow_back' },
  arrow: { ios: 'arrow.right', android: 'arrow_forward', web: 'arrow_forward' },
  chevron: { ios: 'chevron.right', android: 'chevron_right', web: 'chevron_right' },
  close: { ios: 'xmark', android: 'close', web: 'close' },
  rental: { ios: 'house.and.flag.fill', android: 'home_work', web: 'home_work' },
  stocks: { ios: 'chart.line.uptrend.xyaxis', android: 'show_chart', web: 'show_chart' },
  building: { ios: 'building.2.crop.circle.fill', android: 'apartment', web: 'apartment' },
  trend: { ios: 'arrow.up.right', android: 'trending_up', web: 'trending_up' },
  sparkle: { ios: 'sparkles', android: 'auto_awesome', web: 'auto_awesome' },
  briefcase: { ios: 'briefcase.fill', android: 'work', web: 'work' },
  settings: { ios: 'gearshape.fill', android: 'settings', web: 'settings' },
  document: { ios: 'doc.text.fill', android: 'description', web: 'description' },
  help: { ios: 'questionmark.circle.fill', android: 'help', web: 'help' },
  shield: { ios: 'lock.shield.fill', android: 'shield', web: 'shield' },
  logout: { ios: 'rectangle.portrait.and.arrow.right', android: 'logout', web: 'logout' },
  mail: { ios: 'envelope.fill', android: 'mail', web: 'mail' },
  phone: { ios: 'phone.fill', android: 'call', web: 'call' },
  check: { ios: 'checkmark', android: 'check', web: 'check' },
  download: { ios: 'arrow.down.to.line', android: 'download', web: 'download' },
  clock: { ios: 'clock.fill', android: 'schedule', web: 'schedule' },
  identity: { ios: 'person.text.rectangle.fill', android: 'badge', web: 'badge' },
  market: { ios: 'chart.xyaxis.line', android: 'query_stats', web: 'query_stats' },
  milestone: { ios: 'flag.fill', android: 'emoji_events', web: 'emoji_events' },
  account: { ios: 'person.crop.circle', android: 'manage_accounts', web: 'manage_accounts' },
  lock: { ios: 'lock.fill', android: 'lock', web: 'lock' },
  eye: { ios: 'eye.fill', android: 'visibility', web: 'visibility' },
  refresh: { ios: 'arrow.clockwise', android: 'refresh', web: 'refresh' },
  calendar: { ios: 'calendar', android: 'calendar_month', web: 'calendar_month' },
  external: { ios: 'arrow.up.right.square', android: 'open_in_new', web: 'open_in_new' },
} as const satisfies Record<IconName, { ios: string; android: string; web: string }>;
