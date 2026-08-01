import { useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';

import { Achievement, achievements } from '@/lib/achievements';
import { Language, SavedGameProgress } from '@/types/game';

type AchievementsPanelProps = {
  progress: SavedGameProgress;
  language: Language;
  title: string;
};

const modalText = {
  es: { unlocked: 'Conseguido', progress: 'Progreso', close: 'Cerrar' },
  en: { unlocked: 'Unlocked', progress: 'Progress', close: 'Close' },
} as const;

export function AchievementsPanel({ progress, language, title }: AchievementsPanelProps) {
  const [selected, setSelected] = useState<Achievement | null>(null);
  const unlockedCount = achievements.filter((achievement) =>
    achievement.isUnlocked(progress)
  ).length;
  const text = modalText[language];
  const selectedProgress = selected?.getProgress(progress);
  const selectedUnlocked = selected ? selected.isUnlocked(progress) : false;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        {title} ({unlockedCount}/{achievements.length})
      </Text>
      <View style={styles.grid}>
        {achievements.map((achievement) => {
          const unlocked = achievement.isUnlocked(progress);

          return (
            <Pressable
              accessibilityRole="button"
              key={achievement.id}
              onPress={() => setSelected(achievement)}
              style={[styles.badge, !unlocked && styles.badgeLocked]}>
              <Text style={[styles.icon, !unlocked && styles.iconLocked]}>{achievement.icon}</Text>
              <Text style={[styles.label, !unlocked && styles.labelLocked]} numberOfLines={2}>
                {achievement.label[language]}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <Modal
        animationType="fade"
        onRequestClose={() => setSelected(null)}
        transparent
        visible={selected !== null}>
        <Pressable onPress={() => setSelected(null)} style={styles.modalBackdrop}>
          <Pressable style={styles.modalCard}>
            {selected && (
              <>
                <Text style={styles.modalIcon}>{selected.icon}</Text>
                <Text style={styles.modalLabel}>{selected.label[language]}</Text>
                <Text style={styles.modalDescription}>{selected.description[language]}</Text>
                {selectedUnlocked ? (
                  <Text style={styles.modalUnlocked}>✓ {text.unlocked}</Text>
                ) : (
                  selectedProgress && (
                    <Text style={styles.modalProgress}>
                      {text.progress}: {selectedProgress.current}/{selectedProgress.target}
                    </Text>
                  )
                )}
                <Pressable
                  accessibilityRole="button"
                  onPress={() => setSelected(null)}
                  style={styles.modalCloseButton}>
                  <Text style={styles.modalCloseText}>{text.close}</Text>
                </Pressable>
              </>
            )}
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 7,
  },
  title: {
    color: '#F8EBC0',
    fontSize: 15,
    fontWeight: '900',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  badge: {
    alignItems: 'center',
    backgroundColor: '#0E3038',
    borderColor: '#F5C77B',
    borderRadius: 8,
    borderWidth: 1,
    gap: 4,
    paddingHorizontal: 6,
    paddingVertical: 8,
    width: 76,
  },
  badgeLocked: {
    borderColor: '#2D5E68',
    opacity: 0.5,
  },
  icon: {
    fontSize: 22,
  },
  iconLocked: {
    opacity: 0.6,
  },
  label: {
    color: '#FFE39B',
    fontSize: 10,
    fontWeight: '800',
    textAlign: 'center',
  },
  labelLocked: {
    color: '#9ED7D8',
  },
  modalBackdrop: {
    alignItems: 'center',
    backgroundColor: 'rgba(3,16,20,0.72)',
    flex: 1,
    justifyContent: 'center',
    padding: 24,
  },
  modalCard: {
    alignItems: 'center',
    backgroundColor: '#0E3038',
    borderColor: '#F5C77B',
    borderRadius: 12,
    borderWidth: 2,
    gap: 8,
    maxWidth: 320,
    padding: 20,
    width: '100%',
  },
  modalIcon: {
    fontSize: 36,
  },
  modalLabel: {
    color: '#FFE39B',
    fontSize: 17,
    fontWeight: '900',
    textAlign: 'center',
  },
  modalDescription: {
    color: '#BFE0DE',
    fontSize: 13,
    fontWeight: '700',
    lineHeight: 18,
    textAlign: 'center',
  },
  modalUnlocked: {
    color: '#8AD450',
    fontSize: 14,
    fontWeight: '900',
    marginTop: 4,
  },
  modalProgress: {
    color: '#F5C77B',
    fontSize: 14,
    fontWeight: '900',
    marginTop: 4,
  },
  modalCloseButton: {
    alignItems: 'center',
    alignSelf: 'stretch',
    backgroundColor: '#1F76B7',
    borderBottomColor: '#0D3F6A',
    borderBottomWidth: 4,
    borderColor: '#5CB2EA',
    borderRadius: 8,
    borderWidth: 1,
    marginTop: 10,
    paddingVertical: 11,
  },
  modalCloseText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '900',
  },
});
