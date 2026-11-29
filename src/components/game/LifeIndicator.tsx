import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface LifeIndicatorProps {
  lives: number; // 0, 1, 2, or 3
  maxLives?: number;
}

export const LifeIndicator: React.FC<LifeIndicatorProps> = ({ lives, maxLives = 3 }) => {
  const safeLives = Math.max(0, Math.min(maxLives, lives));

  return (
    <View style={styles.container}>
      <Text style={styles.label}>LIVES</Text>
      <View style={styles.heartsRow}>
        {Array.from({ length: maxLives }).map((_, index) => {
          const isAlive = index < safeLives;
          return (
            <Text key={index} style={[styles.heart, !isAlive && styles.heartLost]}>
              {isAlive ? '❤️' : '🖤'}
            </Text>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontSize: 9,
    fontWeight: '800',
    color: '#94A3B8',
    letterSpacing: 1.2,
    marginBottom: 2,
  },
  heartsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  heart: {
    fontSize: 16,
  },
  heartLost: {
    opacity: 0.6,
  },
});
