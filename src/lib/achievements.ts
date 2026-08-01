import { LocalizedText, SavedGameProgress } from '@/types/game';

export type AchievementProgress = {
  current: number;
  target: number;
};

export type Achievement = {
  id: string;
  icon: string;
  label: LocalizedText;
  description: LocalizedText;
  isUnlocked: (progress: SavedGameProgress) => boolean;
  getProgress: (progress: SavedGameProgress) => AchievementProgress;
};

export const achievements: Achievement[] = [
  {
    id: 'first-game',
    icon: '🎮',
    label: { es: 'Primera partida', en: 'First game' },
    description: { es: 'Juega tu primera partida.', en: 'Play your first game.' },
    isUnlocked: (progress) => progress.gamesPlayed >= 1,
    getProgress: (progress) => ({ current: Math.min(progress.gamesPlayed, 1), target: 1 }),
  },
  {
    id: 'dedicated',
    icon: '📖',
    label: { es: 'Jugador dedicado', en: 'Dedicated player' },
    description: { es: 'Juega 10 partidas.', en: 'Play 10 games.' },
    isUnlocked: (progress) => progress.gamesPlayed >= 10,
    getProgress: (progress) => ({ current: progress.gamesPlayed, target: 10 }),
  },
  {
    id: 'marathon',
    icon: '🏃',
    label: { es: 'Maratonista bíblico', en: 'Bible marathoner' },
    description: { es: 'Juega 25 partidas.', en: 'Play 25 games.' },
    isUnlocked: (progress) => progress.gamesPlayed >= 25,
    getProgress: (progress) => ({ current: progress.gamesPlayed, target: 25 }),
  },
  {
    id: 'streak-5',
    icon: '🔥',
    label: { es: 'Racha de 5', en: '5-answer streak' },
    description: {
      es: 'Consigue una racha de 5 aciertos seguidos.',
      en: 'Get a 5-answer correct streak.',
    },
    isUnlocked: (progress) => progress.bestStreak >= 5,
    getProgress: (progress) => ({ current: progress.bestStreak, target: 5 }),
  },
  {
    id: 'streak-10',
    icon: '🔥',
    label: { es: 'Racha de 10', en: '10-answer streak' },
    description: {
      es: 'Consigue una racha de 10 aciertos seguidos.',
      en: 'Get a 10-answer correct streak.',
    },
    isUnlocked: (progress) => progress.bestStreak >= 10,
    getProgress: (progress) => ({ current: progress.bestStreak, target: 10 }),
  },
  {
    id: 'perfect-game',
    icon: '💯',
    label: { es: 'Precisión perfecta', en: 'Perfect accuracy' },
    description: {
      es: 'Termina una partida con 100% de precisión.',
      en: 'Finish a game with 100% accuracy.',
    },
    isUnlocked: (progress) => progress.perfectGames >= 1,
    getProgress: (progress) => ({ current: Math.min(progress.perfectGames, 1), target: 1 }),
  },
  {
    id: 'old-testament-explorer',
    icon: '📜',
    label: { es: 'Explorador del A.T.', en: 'Old Testament explorer' },
    description: {
      es: 'Acierta 20 personajes del Antiguo Testamento (acumulado).',
      en: 'Get 20 Old Testament characters right (lifetime total).',
    },
    isUnlocked: (progress) => progress.oldTestamentCorrect >= 20,
    getProgress: (progress) => ({ current: progress.oldTestamentCorrect, target: 20 }),
  },
  {
    id: 'new-testament-explorer',
    icon: '✝️',
    label: { es: 'Explorador del N.T.', en: 'New Testament explorer' },
    description: {
      es: 'Acierta 20 personajes del Nuevo Testamento (acumulado).',
      en: 'Get 20 New Testament characters right (lifetime total).',
    },
    isUnlocked: (progress) => progress.newTestamentCorrect >= 20,
    getProgress: (progress) => ({ current: progress.newTestamentCorrect, target: 20 }),
  },
  {
    id: 'high-score',
    icon: '⭐',
    label: { es: 'Puntaje alto', en: 'High scorer' },
    description: { es: 'Consigue 25 puntos o más en una partida.', en: 'Score 25+ points in one game.' },
    isUnlocked: (progress) => progress.bestScore >= 25,
    getProgress: (progress) => ({ current: Math.min(progress.bestScore, 25), target: 25 }),
  },
];

export function getUnlockedAchievementIds(progress: SavedGameProgress): string[] {
  return achievements
    .filter((achievement) => achievement.isUnlocked(progress))
    .map((achievement) => achievement.id);
}
