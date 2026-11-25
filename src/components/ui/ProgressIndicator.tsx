import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Card } from './Card';
import { GameIcon } from './GameIcon';
import { TOTAL_LEVELS, BorderRadius, Spacing } from '../../constants/theme';
import { ThemeColors } from '../../constants/colors';

interface ProgressIndicatorProps {
  highestUnlockedLevel: number;
  totalStars: number;
}

export const ProgressIndicator: React.FC<ProgressIndicatorProps> = ({
  highestUnlockedLevel,
  totalStars,
}) => {
  const percentage = Math.min(100, Math.round(((highestUnlockedLevel - 1) / TOTAL_LEVELS) * 100));
  const maxPossibleStars = TOTAL_LEVELS * 3;

  return (
    <Card style={styles.card}>
      <View style={styles.headerRow}>
        <View style={styles.statBox}>
          <Text style={styles.statLabel}>PROGRESS</Text>
          <Text style={styles.statValue}>
            Level {highestUnlockedLevel} <Text style={styles.statMuted}>/ {TOTAL_LEVELS}</Text>
          </Text>
        </View>

        <View style={styles.statDivider} />

        <View style={styles.statBox}>
          <Text style={styles.statLabel}>STARS EARNED</Text>
          <View style={styles.starsRow}>
            <GameIcon name="star" size={16} color="#FBBF24" style={styles.starIcon} />
            <Text style={styles.statValue}>
              {totalStars} <Text style={styles.statMuted}>/ {maxPossibleStars}</Text>
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.barContainer}>
        <View style={styles.barBackground}>
          <View style={[styles.barFill, { width: `${Math.max(4, percentage)}%` }]} />
        </View>
        <Text style={styles.percentageText}>{percentage}% Completed</Text>
      </View>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    width: '100%',
    padding: Spacing.md,
    backgroundColor: '#1E293B',
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.md,
  },
  statBox: {
    flex: 1,
    alignItems: 'center',
  },
  statDivider: {
    width: 1,
    height: 32,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    marginHorizontal: Spacing.sm,
  },
  statLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: '#94A3B8',
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  statValue: {
    fontSize: 18,
    fontWeight: '800',
    color: '#F8FAFC',
  },
  statMuted: {
    fontSize: 13,
    fontWeight: '600',
    color: '#64748B',
  },
  starsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  starIcon: {
    marginRight: 6,
  },
  barContainer: {
    width: '100%',
    gap: 6,
  },
  barBackground: {
    height: 10,
    backgroundColor: '#0F172A',
    borderRadius: BorderRadius.full,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.06)',
  },
  barFill: {
    height: '100%',
    backgroundColor: '#10B981',
    borderRadius: BorderRadius.full,
  },
  percentageText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#94A3B8',
    textAlign: 'right',
  },
});
