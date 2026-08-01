import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown, FadeInUp, ZoomIn } from 'react-native-reanimated';

import {
  CharacterCategory,
  DifficultyFilter,
  GameMode,
  GameSettings,
  Language,
  PlayerCount,
  SavedGameProgress,
  TestamentFilter,
} from '@/types/game';
import { AchievementsPanel } from './AchievementsPanel';
import { CategoryRecordsPanel } from './CategoryRecordsPanel';

type SetupTab = 'play' | 'stats';

type StartPanelProps = {
  labels: {
    start: string;
    tabPlay: string;
    tabStats: string;
    rounds: string;
    mode: string;
    difficulty: string;
    testament: string;
    category: string;
    players: string;
    playersOptions: Record<PlayerCount, string>;
    sound: string;
    soundOn: string;
    soundOff: string;
    soundOnHint: string;
    soundOffHint: string;
    ready: string;
    selectedRounds: string;
    play: string;
    roundOptions: string;
    howToPlay: string;
    instructionOne: string;
    instructionTwo: string;
    instructionThree: string;
    privacyTitle: string;
    privacyText: string;
    bestScore: string;
    bestAccuracy: string;
    gamesPlayed: string;
    resetProgress: string;
    achievements: string;
    categoryRecords: string;
    modeOptions: Record<GameMode, string>;
    difficultyOptions: Record<DifficultyFilter, string>;
    testamentOptions: Record<TestamentFilter, string>;
    categoryOptions: Record<CharacterCategory, string>;
  };
  settings: GameSettings;
  progress: SavedGameProgress;
  language: Language;
  availableCount: number;
  onChange: (settings: Partial<GameSettings>) => void;
  onStart: () => void;
  onResetProgress: () => void;
};

const modeOptions: GameMode[] = ['classic', 'timed'];
const difficultyOptions: DifficultyFilter[] = ['mixed', 'easy', 'medium', 'hard'];
const testamentOptions: TestamentFilter[] = ['all', 'old', 'new'];
const categoryOptions: CharacterCategory[] = ['all', 'women', 'prophets', 'disciples', 'kings', 'leaders'];
const playerOptions: PlayerCount[] = [1, 2];
const roundOptions = [3, 5, 10, 15, 20, 25, 30];

export function StartPanel({
  labels,
  settings,
  progress,
  language,
  availableCount,
  onChange,
  onStart,
  onResetProgress,
}: StartPanelProps) {
  const [activeTab, setActiveTab] = useState<SetupTab>('play');
  const filteredRoundOptions = roundOptions.filter((rounds) => rounds <= availableCount);

  return (
    <Animated.View entering={FadeInUp.duration(360)} style={styles.container}>
      <Animated.Text entering={FadeInDown.delay(80).duration(320)} style={styles.kicker}>
        {labels.start}
      </Animated.Text>

      <Animated.View entering={FadeInUp.delay(110).duration(300)} style={styles.tabBar}>
        <Pressable
          accessibilityRole="button"
          onPress={() => setActiveTab('play')}
          style={[styles.tabButton, activeTab === 'play' && styles.tabButtonActive]}>
          <Text style={[styles.tabText, activeTab === 'play' && styles.tabTextActive]}>
            {labels.tabPlay}
          </Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          onPress={() => setActiveTab('stats')}
          style={[styles.tabButton, activeTab === 'stats' && styles.tabButtonActive]}>
          <Text style={[styles.tabText, activeTab === 'stats' && styles.tabTextActive]}>
            {labels.tabStats}
          </Text>
        </Pressable>
      </Animated.View>

      {activeTab === 'play' && (
        <>
          <Animated.View entering={ZoomIn.delay(140).duration(340)} style={styles.summary}>
            <Text style={styles.summaryValue}>{settings.rounds}</Text>
            <Text style={styles.summaryLabel}>{labels.selectedRounds}</Text>
            <Text style={styles.summaryHint}>{labels.ready}</Text>
          </Animated.View>

          <Animated.View entering={FadeInUp.delay(190).duration(320)} style={styles.section}>
            <Text style={styles.sectionTitle}>{labels.mode}</Text>
            <View style={styles.choiceGrid}>
              {modeOptions.map((option) => (
                <ChoiceButton
                  isSelected={settings.mode === option}
                  key={option}
                  label={labels.modeOptions[option]}
                  onPress={() => onChange({ mode: option })}
                />
              ))}
            </View>
          </Animated.View>

          <Animated.View entering={FadeInUp.delay(220).duration(320)} style={styles.section}>
            <Text style={styles.sectionTitle}>{labels.difficulty}</Text>
            <View style={styles.choiceGrid}>
              {difficultyOptions.map((option) => (
                <ChoiceButton
                  isSelected={settings.difficulty === option}
                  key={option}
                  label={labels.difficultyOptions[option]}
                  onPress={() => onChange({ difficulty: option })}
                />
              ))}
            </View>
          </Animated.View>

          <Animated.View entering={FadeInUp.delay(250).duration(320)} style={styles.section}>
            <Text style={styles.sectionTitle}>{labels.testament}</Text>
            <View style={styles.choiceGrid}>
              {testamentOptions.map((option) => (
                <ChoiceButton
                  isSelected={settings.testament === option}
                  key={option}
                  label={labels.testamentOptions[option]}
                  onPress={() => onChange({ testament: option })}
                />
              ))}
            </View>
          </Animated.View>

          <Animated.View entering={FadeInUp.delay(280).duration(320)} style={styles.section}>
            <Text style={styles.sectionTitle}>{labels.category}</Text>
            <View style={styles.choiceGrid}>
              {categoryOptions.map((option) => (
                <ChoiceButton
                  isSelected={settings.category === option}
                  key={option}
                  label={labels.categoryOptions[option]}
                  onPress={() => onChange({ category: option })}
                />
              ))}
            </View>
          </Animated.View>

          <Animated.View entering={FadeInUp.delay(295).duration(320)} style={styles.section}>
            <Text style={styles.sectionTitle}>{labels.players}</Text>
            <View style={styles.choiceGrid}>
              {playerOptions.map((option) => (
                <ChoiceButton
                  isSelected={settings.players === option}
                  key={option}
                  label={labels.playersOptions[option]}
                  onPress={() => onChange({ players: option })}
                />
              ))}
            </View>
          </Animated.View>

          <Animated.View entering={FadeInUp.delay(310).duration(320)} style={styles.section}>
            <Text style={styles.sectionTitle}>{labels.rounds}</Text>
            <View style={styles.choiceGrid}>
              {filteredRoundOptions.map((rounds) => (
                <ChoiceButton
                  isSelected={settings.rounds === rounds}
                  key={rounds}
                  label={`${rounds}`}
                  onPress={() => onChange({ rounds })}
                />
              ))}
            </View>
            <Text style={styles.helper}>{labels.roundOptions}</Text>
          </Animated.View>

          <Animated.View entering={FadeInUp.delay(325).duration(320)} style={styles.howToPlay}>
            <Text style={styles.sectionTitle}>{labels.howToPlay}</Text>
            <Text style={styles.howToPlayItem}>• {labels.instructionOne}</Text>
            <Text style={styles.howToPlayItem}>• {labels.instructionTwo}</Text>
            <Text style={styles.howToPlayItem}>• {labels.instructionThree}</Text>
          </Animated.View>

          <Animated.View entering={FadeInUp.delay(370).duration(320)} style={styles.actions}>
            <Pressable accessibilityRole="button" onPress={onStart} style={styles.playButton}>
              <Text style={styles.playText}>{labels.play}</Text>
            </Pressable>
          </Animated.View>
        </>
      )}

      {activeTab === 'stats' && (
        <>
          <Animated.View entering={FadeInUp.delay(140).duration(320)} style={styles.progressRow}>
            <ProgressStat label={labels.bestScore} value={`${progress.bestScore}`} />
            <ProgressStat label={labels.bestAccuracy} value={`${progress.bestAccuracy}%`} />
            <ProgressStat label={labels.gamesPlayed} value={`${progress.gamesPlayed}`} />
          </Animated.View>

          <Animated.View entering={FadeInUp.delay(180).duration(320)} style={styles.section}>
            <AchievementsPanel language={language} progress={progress} title={labels.achievements} />
          </Animated.View>

          <Animated.View entering={FadeInUp.delay(220).duration(320)} style={styles.section}>
            <CategoryRecordsPanel
              accuracyLabel={labels.bestAccuracy}
              categoryLabels={labels.categoryOptions}
              progress={progress}
              scoreLabel={labels.bestScore}
              title={labels.categoryRecords}
            />
          </Animated.View>

          <Animated.View entering={FadeInUp.delay(260).duration(320)} style={styles.actions}>
            <Pressable accessibilityRole="button" onPress={onResetProgress} style={styles.resetButton}>
              <Text style={styles.resetText}>{labels.resetProgress}</Text>
            </Pressable>
          </Animated.View>
        </>
      )}
    </Animated.View>
  );
}

type ProgressStatProps = {
  label: string;
  value: string;
};

function ProgressStat({ label, value }: ProgressStatProps) {
  return (
    <View style={styles.progressStat}>
      <Text style={styles.progressValue}>{value}</Text>
      <Text style={styles.progressLabel}>{label}</Text>
    </View>
  );
}

type ChoiceButtonProps = {
  label: string;
  isSelected: boolean;
  onPress: () => void;
};

function ChoiceButton({ label, isSelected, onPress }: ChoiceButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={[styles.choiceButton, isSelected && styles.choiceSelected]}>
      <Text style={[styles.choiceText, isSelected && styles.choiceSelectedText]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#061B20',
    borderColor: '#17434C',
    borderRadius: 8,
    borderWidth: 1,
    gap: 14,
    padding: 12,
  },
  kicker: {
    color: '#FFE39B',
    fontSize: 13,
    fontWeight: '900',
    letterSpacing: 0,
    textTransform: 'uppercase',
  },
  tabBar: {
    backgroundColor: '#0E3038',
    borderColor: '#2B5C66',
    borderRadius: 999,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 4,
    padding: 4,
  },
  tabButton: {
    alignItems: 'center',
    borderRadius: 999,
    flex: 1,
    paddingVertical: 10,
  },
  tabButtonActive: {
    backgroundColor: '#61AD19',
  },
  tabText: {
    color: '#9ED7D8',
    fontSize: 13,
    fontWeight: '900',
  },
  tabTextActive: {
    color: '#FFFFFF',
  },
  summary: {
    alignItems: 'center',
    backgroundColor: '#0E3038',
    borderColor: '#2B5C66',
    borderRadius: 8,
    borderWidth: 1,
    padding: 12,
  },
  summaryValue: {
    color: '#FFFFFF',
    fontSize: 30,
    fontWeight: '900',
    lineHeight: 34,
  },
  summaryLabel: {
    color: '#FFE39B',
    fontSize: 14,
    fontWeight: '800',
    textAlign: 'center',
  },
  summaryHint: {
    color: '#9ED7D8',
    fontSize: 12,
    fontWeight: '800',
    marginTop: 4,
    textAlign: 'center',
  },
  section: {
    gap: 7,
  },
  sectionTitle: {
    color: '#F8EBC0',
    fontSize: 15,
    fontWeight: '900',
  },
  choiceGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 7,
    justifyContent: 'center',
  },
  choiceButton: {
    backgroundColor: '#F5C77B',
    borderBottomColor: '#A96C27',
    borderBottomWidth: 4,
    borderColor: '#FFE0A3',
    borderRadius: 8,
    borderWidth: 1,
    minHeight: 36,
    minWidth: 68,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  choiceSelected: {
    backgroundColor: '#61AD19',
    borderColor: '#B8EE63',
    borderBottomColor: '#2D690D',
  },
  choiceText: {
    color: '#3A2410',
    fontSize: 14,
    fontWeight: '800',
    textAlign: 'center',
  },
  choiceSelectedText: {
    color: '#FFFFFF',
  },
  helper: {
    color: '#9ED7D8',
    fontSize: 12,
    fontWeight: '700',
  },
  howToPlay: {
    backgroundColor: '#0E3038',
    borderColor: '#2B5C66',
    borderRadius: 8,
    borderWidth: 1,
    gap: 6,
    padding: 12,
  },
  howToPlayItem: {
    color: '#BFE0DE',
    fontSize: 12,
    fontWeight: '700',
    lineHeight: 17,
  },
  progressRow: {
    flexDirection: 'row',
    gap: 8,
  },
  progressStat: {
    backgroundColor: '#0E3038',
    borderColor: '#2D5E68',
    borderRadius: 8,
    borderWidth: 1,
    flex: 1,
    padding: 10,
  },
  progressValue: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '900',
    textAlign: 'center',
  },
  progressLabel: {
    color: '#FFE39B',
    fontSize: 11,
    fontWeight: '800',
    textAlign: 'center',
    textTransform: 'uppercase',
  },
  playButton: {
    alignItems: 'center',
    backgroundColor: '#61AD19',
    borderBottomColor: '#2D690D',
    borderBottomWidth: 5,
    borderColor: '#B8EE63',
    borderRadius: 8,
    borderWidth: 2,
    paddingVertical: 16,
  },
  actions: {
    gap: 10,
  },
  resetButton: {
    alignItems: 'center',
    backgroundColor: '#1F76B7',
    borderBottomColor: '#0D3F6A',
    borderBottomWidth: 4,
    borderColor: '#5CB2EA',
    borderRadius: 8,
    borderWidth: 1,
    paddingVertical: 13,
  },
  playText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '900',
  },
  resetText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '900',
  },
});
