import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Language } from '@/types/game';

type LanguageToggleProps = {
  language: Language;
  compact?: boolean;
  onChange: (language: Language) => void;
};

const labels = {
  es: { es: 'Español', en: 'Inglés' },
  en: { es: 'Spanish', en: 'English' },
};

export function LanguageToggle({ language, compact = false, onChange }: LanguageToggleProps) {
  return (
    <View style={[styles.container, compact && styles.compactContainer]}>
      {(['es', 'en'] as const).map((item) => {
        const isSelected = item === language;

        return (
          <Pressable
            accessibilityRole="button"
            key={item}
            onPress={() => onChange(item)}
            style={[styles.button, compact && styles.compactButton, isSelected && styles.selected]}>
            <Text style={[styles.text, compact && styles.compactText, isSelected && styles.selectedText]}>
              {compact ? item.toUpperCase() : labels[language][item]}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignSelf: 'center',
    backgroundColor: '#071719',
    borderColor: '#21434B',
    borderRadius: 999,
    borderWidth: 1,
    flexDirection: 'row',
    padding: 4,
  },
  compactContainer: {
    alignSelf: 'auto',
    padding: 3,
  },
  button: {
    borderRadius: 999,
    minWidth: 92,
    paddingHorizontal: 14,
    paddingVertical: 9,
  },
  compactButton: {
    minWidth: 34,
    paddingHorizontal: 8,
    paddingVertical: 6,
  },
  selected: {
    backgroundColor: '#1D75B8',
  },
  text: {
    color: '#D8E8E8',
    fontSize: 14,
    fontWeight: '900',
    textAlign: 'center',
  },
  compactText: {
    fontSize: 11,
  },
  selectedText: {
    color: '#FFFFFF',
  },
});
