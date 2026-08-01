import { StyleSheet, Text, View } from 'react-native';

import { CharacterCategory, SavedGameProgress } from '@/types/game';

type CategoryRecordsPanelProps = {
  progress: SavedGameProgress;
  title: string;
  categoryLabels: Record<CharacterCategory, string>;
  scoreLabel: string;
  accuracyLabel: string;
};

const categories: CharacterCategory[] = ['all', 'women', 'prophets', 'disciples', 'kings', 'leaders'];

export function CategoryRecordsPanel({
  progress,
  title,
  categoryLabels,
  scoreLabel,
  accuracyLabel,
}: CategoryRecordsPanelProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <View style={styles.table}>
        {categories.map((category) => {
          const record = progress.categoryBests[category];

          return (
            <View key={category} style={styles.row}>
              <Text style={styles.categoryLabel}>{categoryLabels[category]}</Text>
              <Text style={styles.statValue}>
                {scoreLabel} {record ? record.bestScore : '-'}
              </Text>
              <Text style={styles.statValue}>
                {accuracyLabel} {record ? `${record.bestAccuracy}%` : '-'}
              </Text>
            </View>
          );
        })}
      </View>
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
  table: {
    backgroundColor: '#0E3038',
    borderColor: '#2D5E68',
    borderRadius: 8,
    borderWidth: 1,
    overflow: 'hidden',
  },
  row: {
    alignItems: 'center',
    borderBottomColor: 'rgba(255,255,255,0.1)',
    borderBottomWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  categoryLabel: {
    color: '#FFFFFF',
    flex: 1,
    fontSize: 12,
    fontWeight: '800',
  },
  statValue: {
    color: '#FFE39B',
    fontSize: 11,
    fontWeight: '800',
    marginLeft: 8,
  },
});
