import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInUp } from 'react-native-reanimated';

type ClueCardProps = {
  clues: string[];
  canRevealMore: boolean;
  revealLabel: string;
  clueLabel: string;
  onReveal: () => void;
};

export function ClueCard({ clues, canRevealMore, revealLabel, clueLabel, onReveal }: ClueCardProps) {
  return (
    <Animated.View entering={FadeInUp.duration(320)} style={styles.card}>
      <Text style={styles.eyebrow}>{clueLabel}</Text>

      {clues.map((clue, index) => (
        <Animated.View
          entering={FadeInUp.delay(index * 70).duration(280)}
          key={clue}
          style={styles.clueRow}>
          <Text style={styles.clueText}>{clue}</Text>
        </Animated.View>
      ))}

      <View style={styles.dots}>
        {[0, 1, 2, 3, 4].map((item) => (
          <View key={item} style={[styles.dot, item < clues.length && styles.dotActive]} />
        ))}
      </View>

      {canRevealMore && (
        <Animated.View entering={FadeInUp.delay(180).duration(280)}>
          <Pressable accessibilityRole="button" onPress={onReveal} style={styles.revealButton}>
            <Text style={styles.revealBadge}>★</Text>
            <Text style={styles.revealText}>{revealLabel}</Text>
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
  },
  clueText: {
    color: '#281407',
    fontSize: 17,
    fontWeight: '900',
    lineHeight: 23,
    textAlign: 'center',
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
});
