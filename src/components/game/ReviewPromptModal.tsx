import { useState } from 'react';
import { Linking, Modal, Pressable, StyleSheet, Text, View } from 'react-native';

import { SUPPORT_EMAIL } from '@/constants/support';

type ReviewPromptModalProps = {
  visible: boolean;
  labels: {
    question: string;
    yes: string;
    no: string;
    feedbackPrompt: string;
    sendFeedback: string;
    close: string;
    feedbackSubject: string;
  };
  onPositive: () => void;
  onNegative: () => void;
  onClose: () => void;
};

export function ReviewPromptModal({
  visible,
  labels,
  onPositive,
  onNegative,
  onClose,
}: ReviewPromptModalProps) {
  const [step, setStep] = useState<'question' | 'feedback'>('question');

  const handleClose = () => {
    setStep('question');
    onClose();
  };

  const handlePositive = () => {
    onPositive();
    handleClose();
  };

  const handleNegative = () => {
    onNegative();
    setStep('feedback');
  };

  const handleSendFeedback = () => {
    Linking.openURL(`mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(labels.feedbackSubject)}`);
    handleClose();
  };

  return (
    <Modal animationType="fade" onRequestClose={handleClose} transparent visible={visible}>
      <Pressable onPress={handleClose} style={styles.backdrop}>
        <Pressable style={styles.card}>
          {step === 'question' ? (
            <>
              <Text style={styles.icon}>🙏</Text>
              <Text style={styles.question}>{labels.question}</Text>
              <View style={styles.buttonRow}>
                <Pressable accessibilityRole="button" onPress={handlePositive} style={styles.yesButton}>
                  <Text style={styles.buttonText}>{labels.yes}</Text>
                </Pressable>
                <Pressable accessibilityRole="button" onPress={handleNegative} style={styles.noButton}>
                  <Text style={styles.buttonText}>{labels.no}</Text>
                </Pressable>
              </View>
            </>
          ) : (
            <>
              <Text style={styles.icon}>💬</Text>
              <Text style={styles.question}>{labels.feedbackPrompt}</Text>
              <Pressable
                accessibilityRole="button"
                onPress={handleSendFeedback}
                style={styles.yesButton}>
                <Text style={styles.buttonText}>{labels.sendFeedback}</Text>
              </Pressable>
              <Pressable accessibilityRole="button" onPress={handleClose} style={styles.closeButton}>
                <Text style={styles.closeText}>{labels.close}</Text>
              </Pressable>
            </>
          )}
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    alignItems: 'center',
    backgroundColor: 'rgba(3,16,20,0.72)',
    flex: 1,
    justifyContent: 'center',
    padding: 24,
  },
  card: {
    alignItems: 'center',
    backgroundColor: '#0E3038',
    borderColor: '#F5C77B',
    borderRadius: 12,
    borderWidth: 2,
    gap: 10,
    maxWidth: 320,
    padding: 22,
    width: '100%',
  },
  icon: {
    fontSize: 36,
  },
  question: {
    color: '#F8EBC0',
    fontSize: 16,
    fontWeight: '900',
    textAlign: 'center',
  },
  buttonRow: {
    alignSelf: 'stretch',
    flexDirection: 'row',
    gap: 10,
    marginTop: 6,
  },
  yesButton: {
    alignItems: 'center',
    alignSelf: 'stretch',
    backgroundColor: '#61AD19',
    borderBottomColor: '#2D690D',
    borderBottomWidth: 4,
    borderColor: '#B8EE63',
    borderRadius: 8,
    borderWidth: 2,
    flex: 1,
    paddingVertical: 13,
  },
  noButton: {
    alignItems: 'center',
    alignSelf: 'stretch',
    backgroundColor: '#1F76B7',
    borderBottomColor: '#0D3F6A',
    borderBottomWidth: 4,
    borderColor: '#5CB2EA',
    borderRadius: 8,
    borderWidth: 1,
    flex: 1,
    paddingVertical: 13,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '900',
  },
  closeButton: {
    alignItems: 'center',
    marginTop: 4,
    paddingVertical: 8,
  },
  closeText: {
    color: '#9ED7D8',
    fontSize: 13,
    fontWeight: '800',
  },
});
