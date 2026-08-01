import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInUp } from 'react-native-reanimated';

type ClueCardProps = {
  clues: string[];
  canRevealMore: boolean;
  revealLabel: string;
  revealCostLabel?: string;
  clueLabel: string;
  onReveal: () => void;
  canRevealWithAd?: boolean;
  adRevealLabel?: string;
  adRevealLoadingLabel?: string;
  onRevealWithAd?: () => void;
};

export function ClueCard({
  clues,
  canRevealMore,
  revealLabel,
  revealCostLabel,
  clueLabel,
  onReveal,
  canRevealWithAd,
  adRevealLabel,
  adRevealLoadingLabel,
  onRevealWithAd,
}: ClueCardProps) {
  return (
    <Animated.View entering={FadeInUp.duration(320)} style={styles.card}>
      <Text style={styles.eyebrow}>{clueLabel}</Text>

      {clues.map((clue, index) => {
        const isLatest = index === clues.length - 1;

        return (
          <Animated.View
            entering={FadeInUp.delay(index * 70).duration(280)}
            key={clue}
            style={[styles.clueRow, isLatest && styles.clueRowLatest]}>
            <View style={[styles.clueBadge, isLatest && styles.clueBadgeLatest]}>
              <Text style={[styles.clueBadgeText, isLatest && styles.clueBadgeTextLatest]}>
                {index + 1}
              </Text>
            </View>
            <Text style={[styles.clueText, isLatest && styles.clueTextLatest]}>{clue}</Text>
          </Animated.View>
        );
      })}

      <View style={styles.dots}>
        {[0, 1, 2, 3, 4].map((item) => (
          <View key={item} style={[styles.dot, item < clues.length && styles.dotActive]} />
        ))}
      </View>

      {canRevealMore && (
        <Animated.View entering={FadeInUp.delay(180).duration(280)} style={styles.revealGroup}>
          <Pressable accessibilityRole="button" onPress={onReveal} style={styles.revealButton}>
            <Text style={styles.revealBadge}>★</Text>
            <Text style={styles.revealText}>{revealLabel}</Text>
          </Pressable>
          {revealCostLabel && <Text style={styles.revealCost}>{revealCostLabel}</Text>}
        </Animated.View>
      )}

      {canRevealMore && onRevealWithAd && (
        <Animated.View entering={FadeInUp.delay(220).duration(280)}>
          <Pressable
            accessibilityRole="button"
            disabled={!canRevealWithAd}
            onPress={onRevealWithAd}
            style={[styles.adRevealButton, !canRevealWithAd && styles.adRevealButtonLoading]}>
            <Text style={styles.revealBadge}>🎬</Text>
            <Text style={styles.revealText}>
              {canRevealWithAd ? adRevealLabel : adRevealLoadingLabel}
            </Text>
          </Pressable>
        </Animated.View>
      )}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#F7CE88',
    borderBottomColor: '#8C4B1E',
    borderBottomWidth: 5,
    borderColor: '#E19A43',
    borderRadius: 10,
    borderWidth: 2,
    gap: 12,
    overflow: 'hidden',
    padding: 16,
  },
  eyebrow: {
    color: '#2E1608',
    fontSize: 18,
    fontWeight: '900',
    letterSpacing: 0,
    textAlign: 'center',
  },
  clueRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 10,
  },
  clueRowLatest: {
    backgroundColor: 'rgba(184, 117, 37, 0.16)',
    borderColor: '#B87525',
    borderRadius: 8,
    borderWidth: 1,
    marginHorizontal: -6,
    paddingHorizontal: 6,
    paddingVertical: 4,
  },
  clueBadge: {
    alignItems: 'center',
    backgroundColor: 'rgba(58, 36, 16, 0.18)',
    borderRadius: 999,
    height: 22,
    justifyContent: 'center',
    width: 22,
  },
  clueBadgeLatest: {
    backgroundColor: '#B87525',
  },
  clueBadgeText: {
    color: '#3A2410',
    fontSize: 12,
    fontWeight: '900',
  },
  clueBadgeTextLatest: {
    color: '#FFFFFF',
  },
  clueText: {
    color: '#5A3E24',
    flex: 1,
    fontSize: 16,
    fontWeight: '700',
    lineHeight: 22,
  },
  clueTextLatest: {
    color: '#281407',
    fontSize: 17,
    fontWeight: '900',
  },
  dots: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 6,
    justifyContent: 'center',
  },
  dot: {
    backgroundColor: '#D7B378',
    borderRadius: 999,
    height: 10,
    width: 10,
  },
  dotActive: {
    backgroundColor: '#173B35',
  },
  revealGroup: {
    alignItems: 'center',
    gap: 4,
  },
  revealButton: {
    alignItems: 'center',
    alignSelf: 'center',
    backgroundColor: '#B87525',
    borderRadius: 999,
    flexDirection: 'row',
    gap: 7,
    marginTop: 4,
    paddingHorizontal: 14,
    paddingVertical: 9,
  },
  revealBadge: {
    backgroundColor: '#F5B12B',
    borderRadius: 999,
    color: '#7B3F06',
    fontSize: 13,
    fontWeight: '900',
    height: 22,
    lineHeight: 22,
    textAlign: 'center',
    width: 22,
  },
  revealText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '900',
  },
  revealCost: {
    color: '#8C4B1E',
    fontSize: 11,
    fontWeight: '800',
  },
  adRevealButton: {
    alignItems: 'center',
    alignSelf: 'center',
    backgroundColor: '#1D75B8',
    borderRadius: 999,
    flexDirection: 'row',
    gap: 7,
    marginTop: 4,
    paddingHorizontal: 14,
    paddingVertical: 9,
  },
  adRevealButtonLoading: {
    backgroundColor: '#5C7A8C',
    opacity: 0.7,
  },
});
