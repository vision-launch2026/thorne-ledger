import { useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';

import { AppIcon, PageHeader, ScreenFrame, Surface } from '@/components/finance-ui';
import { Colors, type IconName } from '@/constants/finance';

const QUESTIONS = [
  {
    question: 'How do I start investing?',
    answer:
      'Explore opportunities that match your goals, review the investment information and speak with your private client team before making a decision.',
  },
  {
    question: 'What is the minimum investment amount?',
    answer:
      'Minimums vary by opportunity. Each investment page clearly shows its minimum commitment before you continue.',
  },
  {
    question: 'How long does verification take?',
    answer:
      'Most verification checks are completed within a few business days. We will notify you if we need any additional information.',
  },
  {
    question: 'Can I withdraw my funds early?',
    answer:
      'Investment terms differ, and some investments are not immediately liquid. Please review the agreement or contact your client team.',
  },
  {
    question: 'How are returns calculated?',
    answer:
      'Returns depend on the performance and terms of each investment. Forecasts are not guaranteed and may change over time.',
  },
];

export default function HelpScreen() {
  const [expandedQuestion, setExpandedQuestion] = useState<string | null>(null);

  return (
    <ScreenFrame contentStyle={styles.content}>
      <PageHeader title="Help & Support" subtitle="We’re here to help" />

      <View style={styles.section}>
        <Text style={styles.sectionLabel}>GET IN TOUCH</Text>
        <Surface style={styles.contactCard}>
          <ContactRow
            icon="mail"
            title="Email Support"
            detail="support@thorneledger.com"
            action="Email"
          />
          <View style={styles.separator} />
          <ContactRow
            icon="phone"
            title="Call Support"
            detail="+44 (0)20 3XXX XXXX"
            action="Call"
          />
        </Surface>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionLabel}>FREQUENTLY ASKED QUESTIONS</Text>
        <View style={styles.questions}>
          {QUESTIONS.map((item, index) => {
            const expanded = expandedQuestion === item.question;
            return (
              <Pressable
                accessibilityRole="button"
                accessibilityState={{ expanded }}
                key={item.question}
                onPress={() => setExpandedQuestion(expanded ? null : item.question)}>
                <Surface style={styles.questionCard}>
                  <View style={styles.questionRow}>
                    <View style={styles.questionIcon}>
                      <AppIcon name="help" color={Colors.blue} size={13} />
                    </View>
                    <Text style={styles.questionText}>{item.question}</Text>
                    <AppIcon
                      name={expanded ? 'close' : 'chevron'}
                      color={Colors.faint}
                      size={14}
                    />
                  </View>
                  {expanded ? <Text style={styles.answer}>{item.answer}</Text> : null}
                </Surface>
              </Pressable>
            );
          })}
        </View>
      </View>

      <Text style={styles.availability}>Private client support · Monday to Friday, 9am–5pm</Text>
    </ScreenFrame>
  );
}

function ContactRow({
  icon,
  title,
  detail,
  action,
}: {
  icon: IconName;
  title: string;
  detail: string;
  action: string;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => Alert.alert(title, detail)}
      style={styles.contactRow}>
      <View style={styles.contactIcon}>
        <AppIcon name={icon} color={Colors.blue} size={15} />
      </View>
      <View style={styles.contactCopy}>
        <Text style={styles.contactTitle}>{title}</Text>
        <Text style={styles.contactDetail}>{detail}</Text>
      </View>
      <Text style={styles.contactAction}>{action}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  content: { gap: 19 },
  section: { gap: 9 },
  sectionLabel: { color: Colors.faint, fontSize: 8, letterSpacing: 1, fontWeight: '600' },
  contactCard: { paddingHorizontal: 13, paddingVertical: 2 },
  contactRow: { minHeight: 57, flexDirection: 'row', alignItems: 'center', gap: 11 },
  contactIcon: {
    width: 30,
    height: 30,
    borderRadius: 10,
    backgroundColor: Colors.blueDeep,
    alignItems: 'center',
    justifyContent: 'center',
  },
  contactCopy: { flex: 1, gap: 4 },
  contactTitle: { color: Colors.text, fontSize: 9, fontWeight: '600' },
  contactDetail: { color: Colors.muted, fontSize: 8 },
  contactAction: { color: Colors.blue, fontSize: 9, fontWeight: '500' },
  separator: { height: 1, backgroundColor: Colors.border },
  questions: { gap: 8 },
  questionCard: { padding: 12, gap: 10 },
  questionRow: { flexDirection: 'row', alignItems: 'center', gap: 9 },
  questionIcon: {
    width: 24,
    height: 24,
    borderRadius: 8,
    backgroundColor: Colors.blueDeep,
    alignItems: 'center',
    justifyContent: 'center',
  },
  questionText: { flex: 1, color: Colors.text, fontSize: 9, fontWeight: '600' },
  answer: {
    color: Colors.muted,
    fontSize: 9,
    lineHeight: 15,
    paddingLeft: 33,
    paddingBottom: 2,
  },
  availability: { color: Colors.faint, fontSize: 8, textAlign: 'center' },
});
