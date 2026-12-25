import { Ionicons } from '@expo/vector-icons';
import { View } from 'react-native';

import { colors } from '@/src/theme/tokens';

interface LogoProps {
  size?: number;
}

/** Flat brand mark: bell glyph on a primary rounded square. Decorative. */
export function Logo({ size = 64 }: LogoProps) {
  return (
    <View
      accessible={false}
      accessibilityElementsHidden
      importantForAccessibility="no"
      style={{
        width: size,
        height: size,
        borderRadius: size * 0.28,
        backgroundColor: colors.primary,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Ionicons
        name="notifications"
        size={size * 0.56}
        color="#FFFFFF"
        accessible={false}
        importantForAccessibility="no"
      />
    </View>
  );
}
