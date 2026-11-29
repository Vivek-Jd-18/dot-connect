import React from 'react';
import { View, Text, StyleSheet, Modal, ActivityIndicator } from 'react-native';
import { GameButton } from '../ui/GameButton';
import { Card } from '../ui/Card';
import { Spacing, BorderRadius, Shadows } from '../../constants/theme';

interface OutOfLivesModalProps {
  visible: boolean;
  isLoading?: boolean;
  errorMessage?: string | null;
  onWatchAdForLives: () => void;
  onRestartLevel: () => void;
  onReturnToLevels: () => void;
}

export const OutOfLivesModal: React.FC<OutOfLivesModalProps> = ({
  visible,
  isLoading = false,
  errorMessage,
  onWatchAdForLives,
  onRestartLevel,
  onReturnToLevels,
}) => {
  if (!visible) return null;

  return (
    <Modal visible={visible} transparent animationType="fade" statusBarTranslucent>
      <View style={styles.backdrop}>
        <View style={styles.wrapper}>
          <Card style={[styles.modalCard, Shadows.soft]}>
            {/* Heart Icon Badge */}
            <View style={styles.iconContainer}>
              <Text style={styles.iconEmoji}>💔</Text>
            </View>

            <Text style={styles.title}>Out of Lives!</Text>
            <Text style={styles.description}>
              You have made 3 incorrect moves. Watch a short video to restore your lives, or restart the level.
            </Text>

            {errorMessage ? (
              <View style={styles.errorContainer}>
                <Text style={styles.errorText}>{errorMessage}</Text>
              </View>
            ) : null}

            <View style={styles.buttonContainer}>
              {isLoading ? (
                <View style={styles.loadingContainer}>
                  <ActivityIndicator size="small" color="#EF4444" />
                  <Text style={styles.loadingText}>Loading rewarded ad...</Text>
                </View>
              ) : (
                <GameButton
                  title="WATCH AD & GET 3 MORE LIVES"
                  icon="play"
                  variant="primary"
                  size="md"
                  onPress={onWatchAdForLives}
                  style={styles.watchButton}
                />
              )}

              <GameButton
                title="RESTART LEVEL"
                icon="refresh"
                variant="secondary"
                size="md"
                onPress={onRestartLevel}
                disabled={isLoading}
              />

              <GameButton
                title="RETURN TO LEVELS"
                icon="arrow-left"
                variant="ghost"
                size="sm"
                onPress={onReturnToLevels}
                disabled={isLoading}
              />
            </View>
          </Card>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.85)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing.lg,
  },
  wrapper: {
    width: '100%',
    maxWidth: 380,
  },
  modalCard: {
    width: '100%',
    backgroundColor: '#1E293B',
    borderRadius: BorderRadius.xl,
    borderWidth: 2,
    borderColor: '#EF4444',
    padding: Spacing.xl,
    alignItems: 'center',
    gap: Spacing.sm,
  },
  iconContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(239, 68, 68, 0.15)',
    borderWidth: 2,
    borderColor: '#EF4444',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  iconEmoji: {
    fontSize: 32,
  },
  title: {
    fontSize: 24,
    fontWeight: '900',
    color: '#F8FAFC',
    letterSpacing: 1,
    textAlign: 'center',
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
    color: '#94A3B8',
    textAlign: 'center',
    marginBottom: Spacing.sm,
  },
  errorContainer: {
    backgroundColor: 'rgba(239, 68, 68, 0.15)',
    borderWidth: 1,
    borderColor: '#EF4444',
    borderRadius: BorderRadius.md,
    paddingVertical: 8,
    paddingHorizontal: 12,
    width: '100%',
  },
  errorText: {
    color: '#FCA5A5',
    fontSize: 12,
    textAlign: 'center',
    fontWeight: '600',
  },
  buttonContainer: {
    width: '100%',
    gap: Spacing.xs,
    marginTop: Spacing.xs,
  },
  watchButton: {
    backgroundColor: '#EF4444',
  },
  loadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.md,
    gap: Spacing.sm,
  },
  loadingText: {
    color: '#94A3B8',
    fontSize: 14,
    fontWeight: '600',
  },
});
