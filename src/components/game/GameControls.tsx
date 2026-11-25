import React from 'react';
import { View, StyleSheet } from 'react-native';
import { GameButton } from '../ui/GameButton';
import { Spacing } from '../../constants/theme';

interface GameControlsProps {
  canUndo: boolean;
  onUndo: () => void;
  onReset: () => void;
  onHint: () => void;
}

export const GameControls: React.FC<GameControlsProps> = ({
  canUndo,
  onUndo,
  onReset,
  onHint,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.buttonWrapper}>
        <GameButton
          title="UNDO"
          icon="undo"
          variant="secondary"
          size="md"
          disabled={!canUndo}
          onPress={onUndo}
        />
      </View>

      <View style={styles.buttonWrapper}>
        <GameButton
          title="RESET"
          icon="refresh"
          variant="danger"
          size="md"
          onPress={onReset}
        />
      </View>

      <View style={styles.buttonWrapper}>
        <GameButton
          title="HINT"
          icon="star"
          variant="accent"
          size="md"
          onPress={onHint}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    gap: Spacing.sm,
    marginTop: Spacing.md,
  },
  buttonWrapper: {
    flex: 1,
  },
});
