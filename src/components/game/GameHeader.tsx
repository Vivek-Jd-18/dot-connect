import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { GameButton } from '../ui/GameButton';
import { GameIcon } from '../ui/GameIcon';
import { LifeIndicator } from './LifeIndicator';
import { LevelDifficulty } from '../../types/game';
import { Spacing } from '../../constants/theme';

interface GameHeaderProps {
  levelId: number;
  difficulty: LevelDifficulty;
  movesCount: number;
  stars: number;
  lives?: number;
  onBack: () => void;
}

export const GameHeader: React.FC<GameHeaderProps> = ({
  levelId,
  difficulty,
  movesCount,
  stars,
  lives = 3,
  onBack,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.topRow}>
        <GameButton
          title="BACK"
          icon="arrow-left"
          variant="ghost"
          size="sm"
          onPress={onBack}
          style={styles.backButton}
        />

        <View style={styles.titleContainer}>
          <Text style={styles.levelTitle}>LEVEL {levelId}</Text>
          <View style={styles.difficultyBadge}>
            <Text style={styles.difficultyText}>{difficulty.toUpperCase()}</Text>
          </View>
        </View>

        <View style={styles.movesBadge}>
          <Text style={styles.movesLabel}>MOVES</Text>
          <Text style={styles.movesValue}>{movesCount}</Text>
        </View>
      </View>

      <View style={styles.statusRow}>
        <View style={styles.starsRow}>
          {[1, 2, 3].map((starIdx) => (
            <GameIcon
              key={starIdx}
              name="star"
              size={18}
              color={starIdx <= stars ? '#FBBF24' : '#334155'}
              style={styles.starIcon}
            />
          ))}
        </View>

        <LifeIndicator lives={lives} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    paddingHorizontal: Spacing.sm,
    marginBottom: Spacing.xs,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backButton: {
    width: 86,
  },
  titleContainer: {
    alignItems: 'center',
  },
  levelTitle: {
    fontSize: 22,
    fontWeight: '900',
    color: '#F8FAFC',
    letterSpacing: 1.2,
  },
  difficultyBadge: {
    backgroundColor: '#0284C7',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
    marginTop: 2,
  },
  difficultyText: {
    fontSize: 10,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 0.8,
  },
  movesBadge: {
    alignItems: 'flex-end',
    width: 86,
  },
  movesLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: '#94A3B8',
    letterSpacing: 1,
  },
  movesValue: {
    fontSize: 18,
    fontWeight: '800',
    color: '#38BDF8',
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.sm,
    marginTop: 6,
  },
  starsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  starIcon: {
    marginRight: 4,
  },
});
