import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInRight } from 'react-native-reanimated';

type OptionGridProps = {
  options: string[];
  correctAnswer: string;
  selectedOption?: string;
  answered: boolean;
  onChoose: (option: string) => void;
};

export function OptionGrid({
  options,
  correctAnswer,
  selectedOption,
  answered,
  onChoose,
}: OptionGridProps) {
  return (
    <View style={styles.container}>
      {options.map((option, index) => {
        const isSelected = selectedOption === option;
        const isCorrect = answered && option === correctAnswer;
        const isWrong = answered && isSelected && option !== correctAnswer;
        const letter = String.fromCharCode(65 + index);

        return (
          <Animated.View entering={FadeInRight.delay(index * 55).duration(280)} key={option}>
            <Pressable
              accessibilityRole="button"
              disabled={answered}
              onPress={() => onChoose(option)}
              style={[
                styles.option,
                isCorrect && styles.correct,
                isWrong && styles.wrong,
                answered && styles.disabled,
              ]}>
              <Text style={[styles.letterBadge, (isCorrect || isWrong) && styles.resultBadge]}>
                {letter}
              </Text>
              <Text
                style={[
                  styles.optionText,
                  (isCorrect || isWrong) && styles.resultText,
                ]}>
                {option}
              </Text>
            </Pressable>
          </Animated.View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 12,
  },
  option: {
    alignItems: 'center',
    backgroundColor: '#F5C77B',
    borderBottomColor: '#9E5F25',
    borderBottomWidth: 4,
    borderColor: '#FFE0A3',
    borderRadius: 8,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 10,
    minHeight: 48,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  disabled: {
    opacity: 0.92,
  },
  correct: {
    backgroundColor: '#70B829',
    borderColor: '#D7FF7D',
    borderWidth: 2,
  },
  wrong: {
    backgroundColor: '#B84A32',
    borderColor: '#FFB097',
  },
  letterBadge: {
    backgroundColor: '#B87525',
    borderColor: '#704015',
    borderRadius: 999,
    borderWidth: 1,
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '900',
    height: 28,
    lineHeight: 26,
    textAlign: 'center',
    width: 28,
  },
  resultBadge: {
    backgroundColor: 'rgba(255,255,255,0.25)',
    borderColor: 'rgba(255,255,255,0.55)',
  },
  optionText: {
    color: '#2C1708',
    flex: 1,
    fontSize: 17,
    fontWeight: '900',
    textAlign: 'left',
  },
  resultText: {
    color: '#FFFFFF',
  },
});
