import { Image } from 'expo-image';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import {
  Pressable,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ClueCard } from '@/components/game/ClueCard';
import { FeedbackPanel } from '@/components/game/FeedbackPanel';
import { HandoffPanel } from '@/components/game/HandoffPanel';
import { LanguageToggle } from '@/components/game/LanguageToggle';
import { OptionGrid } from '@/components/game/OptionGrid';
import { ProgressPanel } from '@/components/game/ProgressPanel';
import { ResultsPanel } from '@/components/game/ResultsPanel';
import { ReviewPromptModal } from '@/components/game/ReviewPromptModal';
import { StartPanel } from '@/components/game/StartPanel';
import { useGame } from '@/hooks/use-game';
import { useRewardedClueAd } from '@/hooks/use-rewarded-clue-ad';
import { Language } from '@/types/game';

const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.juanp.quiensoybiblia';

function buildShareMessage(
  language: Language,
  score: number,
  correctAnswers: number,
  totalRounds: number,
  accuracy: number
) {
  if (language === 'es') {
    return `¡Obtuve ${score} puntos en ¿Quién Soy? Biblia! 🎯\nAcerté ${correctAnswers}/${totalRounds} personajes bíblicos (${accuracy}% de precisión).\n¿Puedes superarme?\n\n${PLAY_STORE_URL}`;
  }

  return `I scored ${score} points in ¿Quién Soy? Biblia! 🎯\nI got ${correctAnswers}/${totalRounds} Bible characters right (${accuracy}% accuracy).\nCan you beat me?\n\n${PLAY_STORE_URL}`;
}

const copy = {
  es: {
    subtitle: 'Juego bíblico de adivinanzas',
    title: '¿Quién Soy? Biblia',
    description: 'Adivina personajes de la Biblia con pistas.',
    start: 'Nueva partida',
    tabPlay: 'Jugar',
    tabStats: 'Logros y récords',
    rounds: 'Rondas',
    modeLabel: 'Modo',
    difficultyLabel: 'Dificultad',
    testamentLabel: 'Colección',
    categoryLabel: 'Categoría',
    playersLabel: 'Jugadores',
    playersOptions: { 1: 'Individual', 2: 'Pasar y jugar (2)' },
    achievements: 'Logros',
    categoryRecords: 'Récords por categoría',
    streak: 'Racha',
    reviewPrompt: {
      question: '¿Te está gustando ¿Quién Soy? Biblia?',
      yes: '😊 Sí',
      no: '😕 No mucho',
      feedbackPrompt: '¿Nos cuentas qué podemos mejorar?',
      sendFeedback: 'Enviar feedback',
      close: 'Cerrar',
      feedbackSubject: 'Feedback - ¿Quién Soy? Biblia',
    },
    soundLabel: 'Efectos del juego',
    soundOn: 'Con efectos',
    soundOff: 'Sin efectos',
    soundOnHint: 'Aciertos, errores y vibración',
    soundOffHint: 'Partida silenciosa',
    ready: 'Contenido filtrado listo',
    selectedRounds: 'rondas seleccionadas',
    play: 'Jugar',
    home: 'Inicio',
    roundOptions: 'Las rondas se ajustan al contenido disponible.',
    howToPlay: 'Cómo jugar',
    instructionOne: 'Lee la primera pista y elige cuando creas saber quién es.',
    instructionTwo: 'Revela más pistas si necesitas ayuda; cada pista baja el puntaje.',
    instructionThree: 'Revisa las referencias al final para reforzar lo aprendido.',
    privacyTitle: 'Privacidad',
    privacyText:
      'Este juego guarda récords solo en este dispositivo. No requiere cuenta, no muestra anuncios y no recopila datos personales.',
    bestScore: 'Récord',
    bestAccuracy: 'Mejor precisión',
    gamesPlayed: 'Partidas',
    resetProgress: 'Reiniciar récords',
    clueLabel: '¿Quién soy?',
    reveal: 'Revelar otra pista',
    revealWithAd: 'Ver anuncio: pista gratis',
    revealWithAdLoading: 'Preparando anuncio…',
    progress: 'Ronda',
    score: 'Puntos',
    answered: 'Jugadas',
    timeLeft: 'Tiempo',
    options: 'Elige una respuesta',
    correct: '¡Correcto!',
    incorrect: 'Casi. Sigue intentando.',
    answer: 'Respuesta',
    reference: 'Referencia',
    points: 'Puntos ganados',
    next: 'Siguiente personaje',
    seeResults: 'Ver resultados',
    maxScore: 'Máximo',
    accuracy: 'Precisión',
    settings: 'Cambiar ajustes',
    final: {
      title: '¡Partida completada!',
      message: 'Repasa las referencias y vuelve a jugar para seguir aprendiendo.',
      score: 'Puntos',
      answered: 'Jugadas',
      correct: 'Aciertos',
      accuracy: 'Precisión',
      maxScore: 'Máximo',
      restart: 'Jugar otra vez',
      settings: 'Cambiar ajustes',
      review: 'Repaso de la partida',
      yourAnswer: 'Tu respuesta',
      correctAnswer: 'Respuesta correcta',
      cluesUsed: 'Pistas usadas',
      reference: 'Referencia',
      bestScore: 'Récord',
      bestAccuracy: 'Mejor precisión',
      bestStreak: 'Mejor racha',
      newRecord: 'Nuevo récord guardado',
      achievements: 'Logros',
      share: 'Compartir resultado',
      player1: 'Jugador 1',
      player2: 'Jugador 2',
      winner: 'gana',
      tie: '¡Empate!',
      rating: {
        excellent: 'Excelente memoria bíblica.',
        good: 'Vas muy bien; unas pistas menos y sube el puntaje.',
        practice: 'Buen repaso. La próxima ronda puede salir mucho mejor.',
      },
    },
    handoff: {
      title: 'Turno completado',
      message: 'Pasa el dispositivo al Jugador 2 y presiona comenzar cuando esté listo.',
      player1Score: 'Puntos del Jugador 1',
      start: 'Comenzar turno de Jugador 2',
    },
    difficulty: {
      mixed: 'Mixta',
      easy: 'Fácil',
      medium: 'Intermedio',
      hard: 'Difícil',
    },
    mode: {
      classic: 'Sin tiempo',
      timed: 'Contrarreloj',
    },
    testament: {
      all: 'Toda la Biblia',
      old: 'Antiguo Testamento',
      new: 'Nuevo Testamento',
    },
    category: {
      all: 'Todos',
      women: 'Mujeres',
      prophets: 'Profetas',
      disciples: 'Discípulos',
      kings: 'Reyes',
      leaders: 'Líderes',
    },
  },
  en: {
    subtitle: 'Bible guessing game',
    title: '¿Quién Soy? Biblia',
    description: 'Guess Bible characters with clues.',
    start: 'New game',
    tabPlay: 'Play',
    tabStats: 'Achievements & records',
    rounds: 'Rounds',
    modeLabel: 'Mode',
    difficultyLabel: 'Difficulty',
    testamentLabel: 'Collection',
    categoryLabel: 'Category',
    playersLabel: 'Players',
    playersOptions: { 1: 'Single player', 2: 'Pass & play (2)' },
    achievements: 'Achievements',
    categoryRecords: 'Category records',
    streak: 'Streak',
    reviewPrompt: {
      question: 'Are you enjoying ¿Quién Soy? Biblia?',
      yes: '😊 Yes',
      no: '😕 Not really',
      feedbackPrompt: 'Want to tell us what to improve?',
      sendFeedback: 'Send feedback',
      close: 'Close',
      feedbackSubject: 'Feedback - ¿Quién Soy? Biblia',
    },
    soundLabel: 'Sound',
    soundOn: 'On',
    soundOff: 'Silent',
    soundOnHint: 'Correct answers, misses, and vibration',
    soundOffHint: 'Quiet game',
    ready: 'Filtered content ready',
    selectedRounds: 'selected rounds',
    play: 'Play',
    home: 'Home',
    roundOptions: 'Rounds adjust to the available content.',
    howToPlay: 'How to play',
    instructionOne: 'Read the first clue and choose when you think you know who it is.',
    instructionTwo: 'Reveal more clues if you need help; each clue lowers the score.',
    instructionThree: 'Review the references at the end to reinforce what you learned.',
    privacyTitle: 'Privacy',
    privacyText:
      'This game saves records only on this device. It does not require an account, show ads, or collect personal data.',
    bestScore: 'Record',
    bestAccuracy: 'Best accuracy',
    gamesPlayed: 'Games',
    resetProgress: 'Reset records',
    clueLabel: 'Who am I?',
    reveal: 'Reveal another clue',
    revealWithAd: 'Watch ad: free clue',
    revealWithAdLoading: 'Preparing ad…',
    progress: 'Round',
    score: 'Score',
    answered: 'Answered',
    timeLeft: 'Time',
    options: 'Choose an answer',
    correct: 'Correct!',
    incorrect: 'Almost. Keep trying.',
    answer: 'Answer',
    reference: 'Reference',
    points: 'Points earned',
    next: 'Next character',
    seeResults: 'See results',
    maxScore: 'Max',
    accuracy: 'Accuracy',
    settings: 'Change settings',
    final: {
      title: 'Game complete!',
      message: 'Review the references and play again to keep learning.',
      score: 'Score',
      answered: 'Answered',
      correct: 'Correct',
      accuracy: 'Accuracy',
      maxScore: 'Max',
      restart: 'Play again',
      settings: 'Change settings',
      review: 'Game review',
      yourAnswer: 'Your answer',
      correctAnswer: 'Correct answer',
      cluesUsed: 'Clues used',
      reference: 'Reference',
      bestScore: 'Record',
      bestAccuracy: 'Best accuracy',
      bestStreak: 'Best streak',
      newRecord: 'New record saved',
      achievements: 'Achievements',
      share: 'Share result',
      player1: 'Player 1',
      player2: 'Player 2',
      winner: 'wins',
      tie: 'Tie!',
      rating: {
        excellent: 'Excellent Bible memory.',
        good: 'You are close; fewer clues will lift the score.',
        practice: 'Good review. The next round can be much stronger.',
      },
    },
    handoff: {
      title: 'Turn complete',
      message: 'Pass the device to Player 2 and press start when ready.',
      player1Score: 'Player 1 score',
      start: 'Start Player 2 turn',
    },
    difficulty: {
      mixed: 'Mixed',
      easy: 'Easy',
      medium: 'Medium',
      hard: 'Hard',
    },
    mode: {
      classic: 'No time',
      timed: 'Time attack',
    },
    testament: {
      all: 'Full Bible',
      old: 'Old Testament',
      new: 'New Testament',
    },
    category: {
      all: 'All',
      women: 'Women',
      prophets: 'Prophets',
      disciples: 'Disciples',
      kings: 'Kings',
      leaders: 'Leaders',
    },
  },
} as const;

export default function HomeScreen() {
  const {
    state,
    currentCharacter,
    visibleClues,
    answerOptions,
    selectedOption,
    playableCharacters,
    progress,
    timeLeft,
    totalRounds,
    maxScore,
    accuracy,
    canRevealMore,
    currentPoints,
    revealCost,
    startGame,
    startNextPlayer,
    revealClue,
    revealClueWithAd,
    chooseAnswer,
    nextCharacter,
    replayGame,
    returnToSetup,
    changeLanguage,
    changeSettings,
    resetProgress,
    showReviewPrompt,
    dismissReviewPrompt,
    acceptReviewPrompt,
  } = useGame();
  const rewardedClueAd = useRewardedClueAd(revealClueWithAd);
  const { height } = useWindowDimensions();
  const language = state.language;
  const text = copy[language];
  const isAnswered = typeof state.isCorrect === 'boolean';
  const [showSetup, setShowSetup] = useState(false);
  const revealCostLabel =
    revealCost > 0
      ? language === 'es'
        ? `-${revealCost} punto${revealCost === 1 ? '' : 's'}`
        : `-${revealCost} point${revealCost === 1 ? '' : 's'}`
      : undefined;
  const handleShare = () => {
    Share.share({
      message: buildShareMessage(language, state.score, state.correctAnswers, totalRounds, accuracy),
    });
  };
  const isLanding = state.phase === 'setup' && !showSetup;
  const isSetup = state.phase === 'setup' && showSetup;
  const landingHeight = Math.max(620, height - 54);
  const toggleSound = () => changeSettings({ soundEnabled: !state.settings.soundEnabled });
  const goHome = () => {
    if (state.phase === 'setup') {
      setShowSetup(false);
      return;
    }

    returnToSetup();
    setShowSetup(false);
  };
  const openSetup = () => setShowSetup(true);
  const goToSetup = () => {
    returnToSetup();
    setShowSetup(true);
  };
  const beginGame = () => {
    setShowSetup(false);
    startGame();
  };

  return (
    <View style={styles.screen}>
      <StatusBar style="light" />
      <SafeAreaView style={styles.safeArea}>
        <ScrollView
          contentContainerStyle={[
            styles.content,
            isLanding && styles.landingContent,
            isSetup && styles.setupContent,
          ]}
          showsVerticalScrollIndicator={false}>
          {isLanding && (
            <Animated.View
              entering={FadeInDown.duration(360)}
              style={[styles.homeHero, { height: landingHeight }]}>
              <Image
                contentFit="cover"
                source={require('@/assets/images/game-title-art.png')}
                style={StyleSheet.absoluteFill}
              />
              <View style={styles.heroShade} />
              <View style={styles.heroTop}>
                <Pressable
                  accessibilityRole="switch"
                  accessibilityState={{ checked: state.settings.soundEnabled }}
                  onPress={toggleSound}
                  style={styles.iconButton}>
                  <Text style={styles.iconButtonText}>{state.settings.soundEnabled ? '🔊' : '🔇'}</Text>
                </Pressable>
                <LanguageToggle compact language={language} onChange={changeLanguage} />
              </View>
              <View style={styles.heroCopy}>
                <Text style={styles.heroSubtitle}>{text.subtitle}</Text>
                <Text style={styles.heroDescription}>{text.description}</Text>
                <Pressable accessibilityRole="button" onPress={openSetup} style={styles.heroPlayButton}>
                  <Text style={styles.heroPlayText}>{text.play}</Text>
                </Pressable>
              </View>
            </Animated.View>
          )}

          {isSetup && (
            <Animated.View entering={FadeInDown.duration(280)} style={styles.setupTopBar}>
              <Pressable accessibilityRole="button" onPress={goHome} style={styles.iconButton}>
                <Text style={styles.backIconText}>‹</Text>
              </Pressable>
              <Text style={styles.setupTitle}>{text.start}</Text>
              <Pressable
                accessibilityRole="switch"
                accessibilityState={{ checked: state.settings.soundEnabled }}
                onPress={toggleSound}
                style={styles.iconButton}>
                <Text style={styles.iconButtonText}>{state.settings.soundEnabled ? '🔊' : '🔇'}</Text>
              </Pressable>
            </Animated.View>
          )}

          {state.phase !== 'setup' && (
            <Animated.View entering={FadeInDown.duration(280)} style={styles.gameTopBar}>
              <Pressable accessibilityRole="button" onPress={goHome} style={styles.topBackButton}>
                <Text style={styles.backArrow}>‹</Text>
              </Pressable>
              <View style={styles.levelPill}>
                <Text style={styles.levelText}>
                  {text.progress} {state.roundIndex + 1}
                </Text>
              </View>
              <View style={styles.coinPill}>
                <Text style={styles.coinIcon}>★</Text>
                <Text style={styles.coinText}>{state.score}</Text>
              </View>
            </Animated.View>
          )}

          {isSetup && (
            <StartPanel
              availableCount={playableCharacters.length}
              labels={{
                start: text.start,
                tabPlay: text.tabPlay,
                tabStats: text.tabStats,
                rounds: text.rounds,
                mode: text.modeLabel,
                difficulty: text.difficultyLabel,
                testament: text.testamentLabel,
                category: text.categoryLabel,
                players: text.playersLabel,
                playersOptions: text.playersOptions,
                achievements: text.achievements,
                categoryRecords: text.categoryRecords,
                sound: text.soundLabel,
                soundOn: text.soundOn,
                soundOff: text.soundOff,
                soundOnHint: text.soundOnHint,
                soundOffHint: text.soundOffHint,
                ready: text.ready,
                selectedRounds: text.selectedRounds,
                play: text.play,
                roundOptions: text.roundOptions,
                howToPlay: text.howToPlay,
                instructionOne: text.instructionOne,
                instructionTwo: text.instructionTwo,
                instructionThree: text.instructionThree,
                privacyTitle: text.privacyTitle,
                privacyText: text.privacyText,
                bestScore: text.bestScore,
                bestAccuracy: text.bestAccuracy,
                gamesPlayed: text.gamesPlayed,
                resetProgress: text.resetProgress,
                modeOptions: text.mode,
                difficultyOptions: text.difficulty,
                testamentOptions: text.testament,
                categoryOptions: text.category,
              }}
              language={language}
              onChange={changeSettings}
              onResetProgress={resetProgress}
              onStart={beginGame}
              progress={progress}
              settings={state.settings}
            />
          )}

          {state.phase === 'handoff' && (
            <HandoffPanel labels={text.handoff} onStart={startNextPlayer} player1Score={state.score} />
          )}

          {state.phase === 'completed' && (
            <ResultsPanel
              answered={state.answered}
              bestStreak={Math.max(state.bestStreak, state.player1Result?.bestStreak ?? 0)}
              correctAnswers={state.correctAnswers}
              labels={text.final}
              language={language}
              maxScore={maxScore}
              onRestart={replayGame}
              onSettings={goToSetup}
              onShare={handleShare}
              player1Result={state.player1Result}
              progress={progress}
              results={state.results}
              score={state.score}
              totalRounds={totalRounds}
            />
          )}

          {state.phase === 'playing' && currentCharacter && (
            <>
              <ProgressPanel
                answered={state.answered}
                labels={text}
                round={state.roundIndex + 1}
                score={state.score}
                streak={state.streak}
                timeLeft={state.settings.mode === 'timed' ? timeLeft : undefined}
                totalRounds={totalRounds}
              />

              <View style={styles.metaRow}>
                <MetaBadge icon="★" label={text.difficulty[currentCharacter.difficulty]} tone="gold" />
                <MetaBadge
                  icon="📖"
                  label={
                    currentCharacter.testament === 'old'
                      ? language === 'es'
                        ? 'Antiguo'
                        : 'Old'
                      : language === 'es'
                        ? 'Nuevo'
                        : 'New'
                  }
                  tone="blue"
                />
              </View>

              <ClueCard
                adRevealLabel={text.revealWithAd}
                adRevealLoadingLabel={text.revealWithAdLoading}
                canRevealMore={canRevealMore}
                canRevealWithAd={rewardedClueAd.isReady}
                clueLabel={text.clueLabel}
                clues={visibleClues}
                onReveal={revealClue}
                onRevealWithAd={() => rewardedClueAd.show()}
                revealCostLabel={revealCostLabel}
                revealLabel={text.reveal}
              />

              <View style={styles.optionsSection}>
                <Text style={styles.sectionTitle}>{text.options}</Text>
                <OptionGrid
                  answered={isAnswered}
                  correctAnswer={currentCharacter.name[language]}
                  onChoose={chooseAnswer}
                  options={answerOptions}
                  selectedOption={selectedOption}
                />
              </View>

              <FeedbackPanel
                answer={currentCharacter.name[language]}
                characterId={currentCharacter.id}
                isCorrect={state.isCorrect}
                labels={{
                  ...text,
                  next: state.roundIndex + 1 === totalRounds ? text.seeResults : text.next,
                }}
                onNext={nextCharacter}
                points={currentPoints}
                reference={currentCharacter.reference}
              />
            </>
          )}
        </ScrollView>
      </SafeAreaView>

      <ReviewPromptModal
        labels={text.reviewPrompt}
        onClose={dismissReviewPrompt}
        onNegative={() => {}}
        onPositive={acceptReviewPrompt}
        visible={showReviewPrompt}
      />
    </View>
  );
}

type MetaBadgeProps = {
  icon: string;
  label: string;
  tone: 'gold' | 'blue';
};

function MetaBadge({ icon, label, tone }: MetaBadgeProps) {
  const isGold = tone === 'gold';

  return (
    <View style={[styles.metaBadge, isGold ? styles.metaBadgeGold : styles.metaBadgeBlue]}>
      <Text style={[styles.metaIcon, isGold ? styles.metaIconGold : styles.metaIconBlue]}>
        {icon}
      </Text>
      <Text style={styles.metaLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: '#071214',
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  content: {
    alignSelf: 'center',
    backgroundColor: '#09252C',
    borderColor: '#031014',
    borderRadius: 18,
    borderWidth: 2,
    flexGrow: 1,
    gap: 14,
    marginVertical: 14,
    maxWidth: 390,
    minHeight: '96%',
    overflow: 'hidden',
    padding: 14,
    paddingBottom: 24,
    width: '100%',
  },
  setupContent: {
    paddingTop: 10,
    justifyContent: 'center',
  },
  landingContent: {
    justifyContent: 'center',
    padding: 8,
    paddingBottom: 8,
  },
  homeHero: {
    borderColor: '#031014',
    borderRadius: 14,
    borderWidth: 2,
    overflow: 'hidden',
  },
  heroShade: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(5, 27, 32, 0.08)',
  },
  heroTop: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 10,
  },
  iconButton: {
    alignItems: 'center',
    backgroundColor: '#0B3440',
    borderColor: '#D9C06B',
    borderRadius: 999,
    borderWidth: 1,
    height: 36,
    justifyContent: 'center',
    width: 36,
  },
  iconButtonText: {
    color: '#F8E7A2',
    fontSize: 17,
    fontWeight: '900',
    lineHeight: 22,
  },
  backIconText: {
    color: '#F8E7A2',
    fontSize: 30,
    fontWeight: '900',
    lineHeight: 32,
  },
  heroCopy: {
    bottom: 18,
    left: 16,
    position: 'absolute',
    right: 16,
  },
  heroSubtitle: {
    color: '#FFF7D8',
    fontSize: 15,
    fontWeight: '900',
    letterSpacing: 0,
    textAlign: 'center',
    textShadowColor: '#4D2C10',
    textShadowOffset: { height: 2, width: 0 },
    textShadowRadius: 4,
  },
  heroDescription: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
    marginTop: 4,
    textAlign: 'center',
    textShadowColor: '#14333B',
    textShadowOffset: { height: 1, width: 0 },
    textShadowRadius: 3,
  },
  heroPlayButton: {
    alignItems: 'center',
    alignSelf: 'center',
    backgroundColor: '#69B91F',
    borderBottomColor: '#2E6F0E',
    borderBottomWidth: 5,
    borderColor: '#B9F26C',
    borderRadius: 9,
    borderWidth: 2,
    marginTop: 14,
    minWidth: 210,
    paddingVertical: 12,
  },
  heroPlayText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '900',
    letterSpacing: 0,
    textShadowColor: '#2C640D',
    textShadowOffset: { height: 2, width: 0 },
    textShadowRadius: 1,
  },
  gameTopBar: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    minHeight: 34,
  },
  setupTopBar: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    minHeight: 40,
  },
  setupTitle: {
    color: '#F8EBC0',
    fontSize: 18,
    fontWeight: '900',
    textAlign: 'center',
  },
  topBackButton: {
    width: 34,
  },
  backArrow: {
    color: '#F7E8B8',
    fontSize: 30,
    fontWeight: '900',
    lineHeight: 32,
    width: 34,
  },
  levelPill: {
    backgroundColor: '#061315',
    borderColor: '#20363A',
    borderRadius: 8,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 5,
  },
  levelText: {
    color: '#F7E8B8',
    fontSize: 12,
    fontWeight: '900',
  },
  coinPill: {
    alignItems: 'center',
    backgroundColor: '#061315',
    borderColor: '#20363A',
    borderRadius: 999,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  coinIcon: {
    backgroundColor: '#F5A51E',
    borderRadius: 999,
    color: '#7A3A00',
    fontSize: 11,
    fontWeight: '900',
    height: 18,
    lineHeight: 18,
    textAlign: 'center',
    width: 18,
  },
  coinText: {
    color: '#FFE7A1',
    fontSize: 13,
    fontWeight: '900',
  },
  metaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    justifyContent: 'center',
  },
  metaBadge: {
    alignItems: 'center',
    borderBottomWidth: 4,
    borderRadius: 999,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 6,
    minHeight: 34,
    minWidth: 104,
    paddingHorizontal: 9,
    paddingVertical: 5,
  },
  metaBadgeGold: {
    backgroundColor: '#EFAE2D',
    borderBottomColor: '#9C5A08',
    borderColor: '#FFD978',
  },
  metaBadgeBlue: {
    backgroundColor: '#1D75B8',
    borderBottomColor: '#0B3F6D',
    borderColor: '#73C2F3',
  },
  metaIcon: {
    borderRadius: 999,
    fontSize: 11,
    fontWeight: '900',
    height: 21,
    lineHeight: 21,
    overflow: 'hidden',
    textAlign: 'center',
    width: 21,
  },
  metaIconGold: {
    backgroundColor: '#FFF1B8',
    color: '#9C5A08',
  },
  metaIconBlue: {
    backgroundColor: '#D7F1FF',
    color: '#0B4D80',
  },
  metaLabel: {
    color: '#FFFFFF',
    flexShrink: 1,
    fontSize: 12,
    fontWeight: '900',
    textShadowColor: 'rgba(0,0,0,0.35)',
    textShadowOffset: { height: 1, width: 0 },
    textShadowRadius: 1,
  },
  optionsSection: {
    gap: 10,
  },
  sectionTitle: {
    color: '#F8EBC0',
    fontSize: 18,
    fontWeight: '900',
  },
});
