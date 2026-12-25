import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

import { strings } from '@/src/strings';
import { colors, fonts, radius } from '@/src/theme/tokens';
import type { Priority } from '@/src/types';

const variants: Record<
  Priority,
  { background: string; text: string; label: string; icon: 'alert-circle' | 'alert' | 'information-circle' }
> = {
  high: {
    background: '#FDECEC',
    text: colors.danger,
    label: strings.alertDetail.high,
    icon: 'alert-circle',
  },
  medium: {
    background: '#FFF4E5',
    text: '#9A3412',
    label: strings.alertDetail.medium,
    icon: 'alert',
  },
  low: {
    background: '#EAF2FF',
    text: colors.info,
    label: strings.alertDetail.low,
    icon: 'information-circle',
  },
};

export function PriorityBanner({ priority }: { priority: Priority }) {
  const variant = variants[priority] ?? variants.low;

  return (
    <View
      style={[styles.pill, { backgroundColor: variant.background }]}
      accessibilityLabel={variant.label}
    >
      <Ionicons name={variant.icon} size={14} color={variant.text} />
      <Text style={[styles.label, { color: variant.text }]}>{variant.label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  pill: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    minHeight: 32,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: radius.pill,
  },
  label: {
    fontFamily: fonts.semibold,
    fontSize: 12,
    lineHeight: 16,
  },
});
