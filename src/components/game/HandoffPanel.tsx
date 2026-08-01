import { Pressable, StyleSheet, Text } from 'react-native';
import Animated, { ZoomIn } from 'react-native-reanimated';

type HandoffPanelProps = {
  player1Score: number;
  labels: {
    title: string;
    message: string;
    player1Score: string;
    start: string;
  };
  onStart: () => void;
};

export function HandoffPanel({ player1Score, labels, onStart }: HandoffPanelProps) {
  return (
    <Animated.View entering={ZoomIn.duration(280)} style={styles.container}>
      <Text style={styles.icon}>🔄</Text>
      <Text style={styles.title}>{labels.title}</Text>
      <Text style={styles.score}>
        {labels.player1Score}: {player1Score}
      </Text>
      <Text style={styles.message}>{labels.message}</Text>

      <Pressable accessibilityRole="button" onPress={onStart} style={styles.startButton}>
        <Text style={styles.startText}>{labels.start}</Text>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    backgroundColor: '#061B20',
    borderColor: '#17434C',
    borderRadius: 8,
    borderWidth: 1,
    gap: 10,
    padding: 20,
  },
  icon: {
    fontSize: 40,
  },
  title: {
    color: '#F8EBC0',
    fontSize: 20,
    fontWeight: '900',
    textAlign: 'center',
  },
  score: {
    color: '#FFE39B',
    fontSize: 16,
    fontWeight: '900',
  },
  message: {
    color: '#9ED7D8',
    fontSize: 14,
    fontWeight: '700',
    textAlign: 'center',
  },
  startButton: {
    alignItems: 'center',
    alignSelf: 'stretch',
    backgroundColor: '#61AD19',
    borderBottomColor: '#2D690D',
    borderBottomWidth: 5,
    borderColor: '#B8EE63',
    borderRadius: 8,
    borderWidth: 2,
    marginTop: 10,
    paddingVertical: 16,
  },
  startText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '900',
  },
});
