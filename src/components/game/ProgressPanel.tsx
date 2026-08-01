import { StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInUp, useAnimatedStyle, withTiming } from 'react-native-reanimated';

type ProgressPanelProps = {
  round: number;
  totalRounds: number;
  score: number;
  answered: number;
  streak: number;
  timeLeft?: number;
  labels: {
    progress: string;
    score: string;
    answered: string;
    streak: string;
    timeLeft?: string;
  };
};

export function ProgressPanel({
  round,
  totalRounds,
  score,
  answered,
  streak,
  timeLeft,
  labels,
}: ProgressPanelProps) {
  const progress = totalRounds > 0 ? round / totalRounds : 0;
  const progressStyle = useAnimatedStyle(() => ({
    width: withTiming(`${Math.min(progress, 1) * 100}%`, { duration: 380 }),
  }));

  return (
    <Animated.View entering={FadeInUp.duration(300)} style={styles.container}>
      <View style={styles.stats}>
        <View>
          <Text style={styles.label}>{labels.progress}</Text>
          <Text style={styles.value}>
            {round}/{totalRounds}
          </Text>
        </View>
        <View>
          <Text style={styles.label}>{labels.score}</Text>
          <Text style={styles.value}>{score}</Text>
        </View>
        <View>
          <Text style={styles.label}>{labels.answered}</Text>
          <Text style={styles.value}>{answered}</Text>
        </View>
        {streak >= 2 && (
          <View>
            <Text style={styles.label}>{labels.streak}</Text>
            <Text style={[styles.value, styles.streakValue]}>🔥{streak}</Text>
          </View>
        )}
        {typeof timeLeft === 'number' && labels.timeLeft && (
          <View>
            <Text style={styles.label}>{labels.timeLeft}</Text>
            <Text style={[styles.value, timeLeft <= 5 && styles.danger]}>{timeLeft}s</Text>
          </View>
        )}
      </View>
      <View style={styles.track}>
        <Animated.View style={[styles.fill, progressStyle]} />
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#071719',
    borderColor: '#24464F',
    borderRadius: 8,
    borderWidth: 1,
    gap: 9,
    padding: 10,
  },
  stats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  label: {
    color: '#89BFC0',
    fontSize: 10,
    fontWeight: '700',
    marginBottom: 4,
    textTransform: 'uppercase',
  },
  value: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '900',
  },
  danger: {
    color: '#A8463D',
  },
  streakValue: {
    color: '#F5A51E',
  },
  track: {
    backgroundColor: '#031014',
    borderRadius: 999,
    height: 7,
    overflow: 'hidden',
  },
  fill: {
    backgroundColor: '#69B91F',
    borderRadius: 999,
    height: '100%',
  },
});
