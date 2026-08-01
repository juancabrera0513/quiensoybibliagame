import { Image } from 'expo-image';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { ZoomIn } from 'react-native-reanimated';

import { getCharacterPortrait } from '@/constants/portraits';

type FeedbackPanelProps = {
  isCorrect?: boolean;
  characterId: string;
  answer: string;
  reference?: string;
  points: number;
  labels: {
    correct: string;
    incorrect: string;
    answer: string;
    reference: string;
    points: string;
    next: string;
  };
  onNext: () => void;
};

export function FeedbackPanel({
  isCorrect,
  characterId,
  answer,
  reference,
  points,
  labels,
  onNext,
}: FeedbackPanelProps) {
  if (typeof isCorrect !== 'boolean') {
    return null;
  }

  return (
    <Animated.View entering={ZoomIn.duration(260)} style={styles.container}>
      <View style={[styles.ribbon, isCorrect ? styles.correctRibbon : styles.incorrectRibbon]}>
        <Text style={styles.ribbonText}>{isCorrect ? labels.correct : labels.incorrect}</Text>
      </View>

      <View style={styles.portraitFrame}>
        <Image
          contentFit="cover"
          source={getCharacterPortrait(characterId)}
          style={styles.portrait}
        />
      </View>

      <Text style={styles.namePlate}>{answer}</Text>

      <Text style={styles.pointsText}>{isCorrect ? `+ ${points}` : labels.answer}</Text>
      {!isCorrect && <Text style={styles.detail}>{answer}</Text>}

      {reference && (
        <Text style={styles.reference}>
          {labels.reference}: {reference}
        </Text>
      )}

      <Pressable accessibilityRole="button" onPress={onNext} style={styles.nextButton}>
        <Text style={styles.nextText}>{labels.next}</Text>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  ribbon: {
    borderBottomColor: '#1F5D0E',
    borderBottomWidth: 5,
    borderColor: '#8FE457',
    borderRadius: 8,
    borderWidth: 2,
    minWidth: 230,
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  correctRibbon: {
    backgroundColor: '#5FAE1E',
  },
  incorrectRibbon: {
    backgroundColor: '#B84A32',
    borderBottomColor: '#742817',
    borderColor: '#FFA185',
  },
  ribbonText: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '900',
    textAlign: 'center',
    textShadowColor: '#2D5A13',
    textShadowOffset: { height: 2, width: 0 },
    textShadowRadius: 1,
  },
  portraitFrame: {
    backgroundColor: '#F6CE72',
    borderColor: '#FFD66C',
    borderRadius: 999,
    borderWidth: 4,
    height: 172,
    overflow: 'hidden',
    width: 172,
  },
  portrait: {
    height: '100%',
    width: '100%',
  },
  namePlate: {
    backgroundColor: '#F5C77B',
    borderBottomColor: '#A96C27',
    borderBottomWidth: 4,
    borderColor: '#FFE0A3',
    borderRadius: 8,
    borderWidth: 1,
    color: '#3A2410',
    fontSize: 20,
    fontWeight: '900',
    minWidth: 150,
    overflow: 'hidden',
    paddingHorizontal: 18,
    paddingVertical: 8,
    textAlign: 'center',
  },
  pointsText: {
    color: '#FFFFFF',
    fontSize: 23,
    fontWeight: '900',
    textShadowColor: '#061315',
    textShadowOffset: { height: 2, width: 0 },
    textShadowRadius: 1,
  },
  detail: {
    color: '#F9EAC0',
    fontSize: 15,
    fontWeight: '800',
    textAlign: 'center',
  },
  reference: {
    color: '#BFE0DE',
    fontSize: 13,
    fontWeight: '800',
    lineHeight: 18,
    textAlign: 'center',
  },
  nextButton: {
    alignItems: 'center',
    backgroundColor: '#69B91F',
    borderBottomColor: '#2E6F0E',
    borderBottomWidth: 5,
    borderColor: '#B9F26C',
    borderRadius: 9,
    borderWidth: 2,
    minWidth: 230,
    paddingVertical: 13,
  },
  nextText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '900',
    textShadowColor: '#2C640D',
    textShadowOffset: { height: 2, width: 0 },
    textShadowRadius: 1,
  },
});
