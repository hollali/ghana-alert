import { MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { CategoryIcon } from '@/src/components/CategoryIcon';
import { Logo } from '@/src/components/Logo';
import { Screen } from '@/src/components/Screen';
import { SearchBar } from '@/src/components/SearchBar';
import { featuredAlert } from '@/src/data/alerts';
import { categories } from '@/src/data/categories';
import { strings } from '@/src/strings';
import { useAuthStore } from '@/src/store/authStore';
import { cardShadow, colors, fonts, radius, ripple } from '@/src/theme/tokens';
import type { CategorySlug } from '@/src/types';
import { firstName, greeting } from '@/src/utils/greeting';

const homeCategorySlugs: CategorySlug[] = [
  'product-safety',
  'food-health',
  'scams-fraud',
  'services',
  'travel-transport',
  'other',
];

const SCREEN_PADDING = 16;

export default function HomeScreen() {
  const user = useAuthStore((state) => state.user);

  return (
    <Screen edges={['top']} background={colors.background}>
      <StatusBar style="dark" />
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View style={styles.brand}>
            <Logo size={28} />
            <Text style={styles.brandText}>
              <Text style={styles.navy}>Ghana</Text>
              <Text style={styles.amber}>Alert</Text>
            </Text>
          </View>
          <Pressable
            onPress={() => router.push('/alerts')}
            hitSlop={10}
            android_ripple={{ color: ripple.primary, borderless: true }}
            accessibilityRole="button"
            accessibilityLabel="View alerts"
            style={styles.bellButton}
          >
            <Ionicons name="notifications-outline" size={24} color={colors.primary} />
            <View style={styles.badgeDot} />
          </Pressable>
        </View>

        <View style={styles.greetingBlock}>
          <Text style={styles.greeting} accessibilityRole="header">
            {`${greeting()}\n${firstName(user?.name ?? 'Friend')}`}
          </Text>
          <Text style={styles.safeLine}>{strings.home.safe}</Text>
        </View>

        <SearchBar
          placeholder={strings.home.searchPlaceholder}
          onPress={() =>
            router.push({ pathname: '/alerts', params: { focus: String(Date.now()) } })
          }
          accessibilityLabel={strings.home.searchPlaceholder}
        />

        <Pressable
          onPress={() => router.push(`/alert/${featuredAlert.id}`)}
          android_ripple={{ color: ripple.onPrimary }}
          accessibilityRole="button"
          accessibilityLabel={`${strings.home.featured}. ${featuredAlert.title}. ${strings.home.viewDetails}`}
          style={({ pressed }) => [styles.banner, pressed && styles.pressed]}
        >
          <View style={styles.bannerIcon}>
            <MaterialCommunityIcons name="bullhorn" size={24} color="#FFFFFF" />
          </View>
          <View style={styles.bannerText}>
            <Text style={styles.bannerTitle}>{strings.home.featured}</Text>
            <Text style={styles.bannerSummary} numberOfLines={2}>
              {featuredAlert.summary}
            </Text>
            <Text style={styles.bannerLink}>{strings.home.viewDetails} →</Text>
          </View>
        </Pressable>

        <View style={styles.categoriesSection}>
          <Text style={styles.sectionTitle} accessibilityRole="header">
            {strings.home.categories}
          </Text>
          <View style={styles.grid}>
            {homeCategorySlugs.map((slug) => {
              const category = categories.find((item) => item.slug === slug);
              if (!category) return null;
              return (
                <Pressable
                  key={slug}
                  onPress={() => router.push(`/category/${slug}`)}
                  android_ripple={{ color: ripple.primary }}
                  accessibilityRole="button"
                  accessibilityLabel={category.name}
                  style={({ pressed }) => [styles.tile, pressed && styles.pressed]}
                >
                  <View style={styles.tileIcon}>
                    <CategoryIcon slug={slug} size={56} />
                  </View>
                  <Text style={styles.tileLabel} numberOfLines={2}>
                    {category.name}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: SCREEN_PADDING,
    paddingBottom: 32,
    gap: 18,
  },
  header: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  brandText: {
    fontFamily: fonts.bold,
    fontSize: 18,
    lineHeight: 24,
    letterSpacing: -0.3,
  },
  navy: {
    color: colors.primary,
  },
  amber: {
    color: colors.accent,
  },
  bellButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: -8,
  },
  badgeDot: {
    position: 'absolute',
    top: 9,
    right: 10,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.danger,
    borderWidth: 1.5,
    borderColor: colors.background,
  },
  greetingBlock: {
    gap: 2,
    marginTop: -4,
  },
  greeting: {
    fontFamily: fonts.bold,
    fontSize: 22,
    lineHeight: 28,
    color: colors.text,
  },
  safeLine: {
    marginTop: 4,
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 20,
    color: colors.textMuted,
  },
  banner: {
    minHeight: 120,
    flexDirection: 'row',
    gap: 12,
    padding: 16,
    borderRadius: radius.lg,
    backgroundColor: colors.primary,
    ...cardShadow,
  },
  bannerIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bannerText: {
    flex: 1,
    gap: 3,
  },
  bannerTitle: {
    fontFamily: fonts.bold,
    fontSize: 16,
    lineHeight: 21,
    color: '#FFFFFF',
  },
  bannerSummary: {
    fontFamily: fonts.regular,
    fontSize: 13,
    lineHeight: 18,
    color: 'rgba(255, 255, 255, 0.85)',
  },
  bannerLink: {
    marginTop: 2,
    fontFamily: fonts.semibold,
    fontSize: 13,
    lineHeight: 18,
    color: '#FFFFFF',
  },
  categoriesSection: {
    gap: 12,
  },
  sectionTitle: {
    fontFamily: fonts.semibold,
    fontSize: 18,
    lineHeight: 24,
    // Android-only: drop the extra font padding iOS doesn't apply, so the
    // heading sits at the same height/spacing on both platforms.
    includeFontPadding: false,
    color: colors.text,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    // Negative margins cancel the tiles' horizontal gutter padding so the
    // outer icons stay flush with the screen padding (16) on both platforms.
    // Percentage-width columns (below) avoid the fractional-pixel + flex-gap
    // wrapping differences between iOS and Android layout engines.
    marginHorizontal: -6,
  },
  tile: {
    width: '33.333%',
    paddingHorizontal: 6,
    marginBottom: 16,
    alignItems: 'center',
    gap: 8,
    paddingVertical: 4,
    borderRadius: radius.md,
  },
  tileIcon: {
    width: 56,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tileLabel: {
    minHeight: 32,
    fontFamily: fonts.medium,
    fontSize: 12,
    lineHeight: 16,
    includeFontPadding: false,
    textAlign: 'center',
    color: colors.text,
  },
  pressed: {
    opacity: 0.82,
  },
});
