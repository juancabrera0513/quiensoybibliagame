import { Image } from 'expo-image';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Language, PlayerSummary, RoundResult, SavedGameProgress } from '@/types/game';
import { AchievementsPanel } from './AchievementsPanel';

type ResultsPanelProps = {
  score: number;
  maxScore: number;
  answered: number;
  correctAnswers: number;
  totalRounds: number;
  bestStreak: number;
  results: RoundResult[];
  progress: SavedGameProgress;
  language: Language;
  player1Result?: PlayerSummary;
  labels: {
    title: string;
    message: string;
    score: string;
    answered: string;
    correct: string;
    accuracy: string;
    maxScore: string;
    restart: string;
    settings: string;
    review: string;
    yourAnswer: string;
    correctAnswer: string;
    cluesUsed: string;
    reference: string;
    bestScore: string;
    bestAccuracy: string;
    bestStreak: string;
    newRecord: string;
    achievements: string;
    share: string;
    player1: string;
    player2: string;
    winner: string;
    tie: string;
    rating: {
      excellent: string;
      good: string;
      practice: string;
    };
  };
  onRestart: () => void;
  onSettings: () => void;
  onShare: () => void;
};

export function ResultsPanel({
  score,
  answered,
  correctAnswers,
  totalRounds,
  bestStreak,
  results,
  progress,
  language,
  player1Result,
  labels,
  onRestart,
  onSettings,
  onShare,
}: ResultsPanelProps) {
  const accuracy = totalRounds > 0 ? Math.round((correctAnswers / totalRounds) * 100) : 0;
  const hasNewRecord = score >= progress.bestScore || accuracy >= progress.bestAccuracy;
  const bestScore = Math.max(progress.bestScore, score);
  const bestAccuracy = Math.max(progress.bestAccuracy, accuracy);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{labels.score}</Text>

      <Image
        contentFit="contain"
        source={require('@/assets/images/game-trophy.png')}
        style={styles.trophy}
      />

      {player1Result && (
        <View style={styles.vsCard}>
          <View style={styles.vsRow}>
            <Text style={styles.vsLabel}>{labels.player1}</Text>
            <Text style={styles.vsValue}>{player1Result.score}</Text>
          </View>
          <View style={styles.vsRow}>
            <Text style={styles.vsLabel}>{labels.player2}</Text>
            <Text style={styles.vsValue}>{score}</Text>
          </View>
          <Text style={styles.vsWinner}>
            {player1Result.score === score
              ? labels.tie
              : `${player1Result.score > score ? labels.player1 : labels.player2} ${labels.winner}`}
          </Text>
        </View>
      )}

      <Text style={styles.score}>{score}</Text>
      <Text style={styles.best}>
        {labels.bestScore}: {bestScore}
      </Text>
      {hasNewRecord && <Text style={styles.record}>{labels.newRecord}</Text>}

      <View style={styles.rows}>
        <StatRow icon="🎮" label={labels.answered} value={`${answered}/${totalRounds}`} />
        <StatRow icon="✓" label={labels.correct} value={`${correctAnswers}`} />
        <StatRow icon="⏱" label={labels.accuracy} value={`${accuracy}%`} />
        <StatRow icon="★" label={labels.bestAccuracy} value={`${bestAccuracy}%`} />
        <StatRow icon="🔥" label={labels.bestStreak} value={`${bestStreak}`} />
      </View>

      <AchievementsPanel language={language} progress={progress} title={labels.achievements} />

      {results.length > 0 && (
        <View style={styles.review}>
          <Text style={styles.reviewTitle}>{labels.review}</Text>
          {results.slice(0, 5).map((result, index) => (
            <View
              key={`${result.characterId}-${index}`}
              style={[styles.reviewItem, result.isCorrect ? styles.reviewCorrect : styles.reviewWrong]}>
              <Text style={styles.reviewAnswer}>
                {index + 1}. {result.correctAnswer}
              </Text>
              <Text style={styles.reviewMeta}>
                {labels.cluesUsed}: {result.cluesUsed}
                {result.reference ? ` · ${labels.reference}: ${result.reference}` : ''}
              </Text>
            </View>
          ))}
        </View>
      )}

      <Pressable accessibilityRole="button" onPress={onShare} style={styles.shareButton}>
        <Text style={styles.actionText}>📤 {labels.share}</Text>
      </Pressable>
      <Pressable accessibilityRole="button" onPress={onSettings} style={styles.leaderboardButton}>
        <Text style={styles.actionText}>🏆 {labels.settings}</Text>
      </Pressable>
      <Pressable accessibilityRole="button" onPress={onRestart} style={styles.restartButton}>
        <Text style={styles.actionText}>{labels.restart}</Text>
      </Pressable>
    </View>
  );
}

type StatRowProps = {
  icon: string;
  label: string;
  value: string;
};

function StatRow({ icon, label, value }: StatRowProps) {
  return (
    <View style={styles.statRow}>
      <Text style={styles.statIcon}>{icon}</Text>
      <Text style={styles.statLabel}>{label}</Text>
      <Text style={styles.statValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    gap: 10,
    padding: 8,
  },
  title: {
    color: '#F8EBC0',
    fontSize: 16,
    fontWeight: '900',
    textAlign: 'center',
  },
  trophy: {
    height: 190,
    width: 230,
  },
  score: {
    color: '#FFFFFF',
    fontSize: 42,
    fontWeight: '900',
    lineHeight: 46,
    textShadowColor: '#061315',
    textShadowOffset: { height: 3, width: 0 },
    textShadowRadius: 1,
  },
  best: {
    color: '#FFE39B',
    fontSize: 14,
    fontWeight: '900',
  },
  vsCard: {
    alignSelf: 'stretch',
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderColor: 'rgba(255,255,255,0.16)',
    borderRadius: 8,
    borderWidth: 1,
    gap: 4,
    padding: 10,
  },
  vsRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  vsLabel: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
  },
  vsValue: {
    color: '#FFE39B',
    fontSize: 16,
    fontWeight: '900',
  },
  vsWinner: {
    color: '#F5C77B',
    fontSize: 13,
    fontWeight: '900',
    marginTop: 4,
    textAlign: 'center',
  },
  record: {
    backgroundColor: '#F5C77B',
    borderRadius: 999,
    color: '#3A2410',
    fontSize: 12,
    fontWeight: '900',
    overflow: 'hidden',
    paddingHorizontal: 12,
    paddingVertical: 6,
    textAlign: 'center',
  },
  rows: {
    alignSelf: 'stretch',
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderColor: 'rgba(255,255,255,0.16)',
    borderRadius: 8,
    borderWidth: 1,
    overflow: 'hidden',
  },
  statRow: {
    alignItems: 'center',
    borderBottomColor: 'rgba(255,255,255,0.13)',
    borderBottomWidth: 1,
    flexDirection: 'row',
    gap: 8,
    minHeight: 35,
    paddingHorizontal: 10,
  },
  statIcon: {
    color: '#FFD05A',
    fontSize: 15,
    width: 22,
  },
  statLabel: {
    color: '#FFFFFF',
    flex: 1,
    fontSize: 12,
    fontWeight: '900',
  },
  statValue: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '900',
  },
  review: {
    alignSelf: 'stretch',
    gap: 7,
  },
  reviewTitle: {
    color: '#F8EBC0',
    fontSize: 14,
    fontWeight: '900',
  },
  reviewItem: {
    borderRadius: 8,
    gap: 3,
    padding: 9,
  },
  reviewCorrect: {
    backgroundColor: 'rgba(105, 185, 31, 0.25)',
  },
  reviewWrong: {
    backgroundColor: 'rgba(184, 74, 50, 0.28)',
  },
  reviewAnswer: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '900',
  },
  reviewMeta: {
    color: '#BFE0DE',
    fontSize: 11,
    fontWeight: '700',
    lineHeight: 15,
  },
  shareButton: {
    alignItems: 'center',
    alignSelf: 'stretch',
    backgroundColor: '#B87525',
    borderBottomColor: '#6E4416',
    borderBottomWidth: 5,
    borderColor: '#FFD08A',
    borderRadius: 9,
    borderWidth: 1,
    paddingVertical: 12,
  },
  leaderboardButton: {
    alignItems: 'center',
    alignSelf: 'stretch',
    backgroundColor: '#1F76B7',
    borderBottomColor: '#0D3F6A',
    borderBottomWidth: 5,
    borderColor: '#5CB2EA',
    borderRadius: 9,
    borderWidth: 1,
    paddingVertical: 12,
  },
  restartButton: {
    alignItems: 'center',
    alignSelf: 'stretch',
    backgroundColor: '#69B91F',
    borderBottomColor: '#2E6F0E',
    borderBottomWidth: 5,
    borderColor: '#B9F26C',
    borderRadius: 9,
    borderWidth: 2,
    paddingVertical: 12,
  },
  actionText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '900',
    textShadowColor: 'rgba(0,0,0,0.45)',
    textShadowOffset: { height: 2, width: 0 },
    textShadowRadius: 1,
  },
});
