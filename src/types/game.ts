export type Language = 'es' | 'en';

export type Difficulty = 'easy' | 'medium' | 'hard';

export type DifficultyFilter = Difficulty | 'mixed';

export type Testament = 'old' | 'new';

export type TestamentFilter = Testament | 'all';

export type GamePhase = 'setup' | 'playing' | 'completed';

export type GameMode = 'classic' | 'timed';

export type CharacterCategory = 'all' | 'women' | 'prophets' | 'disciples' | 'kings' | 'leaders';

export type GameSettings = {
  mode: GameMode;
  difficulty: DifficultyFilter;
  testament: TestamentFilter;
  category: CharacterCategory;
  rounds: number;
  soundEnabled: boolean;
};

export type RoundResult = {
  characterId: string;
  selectedAnswer: string;
  correctAnswer: string;
  isCorrect: boolean;
  points: number;
  cluesUsed: number;
  reference?: string;
};

export type SavedGameProgress = {
  gamesPlayed: number;
  bestScore: number;
  bestAccuracy: number;
  lastScore: number;
  lastAccuracy: number;
};

export type LocalizedText = {
  es: string;
  en: string;
};

export type LocalizedList = {
  es: string[];
  en: string[];
};

export type BibleCharacter = {
  id: string;
  difficulty: Difficulty;
  testament: Testament;
  name: LocalizedText;
  clues: LocalizedList;
  options: LocalizedList;
  reference?: string;
};

export type GameState = {
  phase: GamePhase;
  language: Language;
  settings: GameSettings;
  roundIds: string[];
  roundIndex: number;
  revealedClues: number;
  selectedOptionId?: string;
  isCorrect?: boolean;
  score: number;
  answered: number;
  correctAnswers: number;
  results: RoundResult[];
  completed: boolean;
};
