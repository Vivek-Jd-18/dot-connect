import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Modal, Animated } from 'react-native';
import { GameButton } from '../ui/GameButton';
import { GameIcon } from '../ui/GameIcon';
import { Card } from '../ui/Card';
import { Confetti } from './Confetti';
import { Spacing, BorderRadius, TOTAL_LEVELS } from '../../constants/theme';

interface VictoryOverlayProps {
  visible: boolean;
  levelId: number;
  stars: number;
  moves: number;
  onNextLevel: () => void;
  onReplay: () => void;
  onHome: () => void;
}

export const VictoryOverlay: React.FC<VictoryOverlayProps> = ({
  visible,
  levelId,
  stars,
  moves,
  onNextLevel,
  onReplay,
  onHome,
}) => {
  const cardScale = useRef(new Animated.Value(0.75)).current;
  const cardOpacity = useRef(new Animated.Value(0)).current;

  // Star sequential scale animations
  const star1Scale = useRef(new Animated.Value(0)).current;
  const star2Scale = useRef(new Animated.Value(0)).current;
  const star3Scale = useRef(new Animated.Value(0)).current;

  const isFinalLevel = levelId >= TOTAL_LEVELS;

  useEffect(() => {
    if (visible) {
      cardScale.setValue(0.75);
      cardOpacity.setValue(0);
      star1Scale.setValue(0);
      star2Scale.setValue(0);
      star3Scale.setValue(0);

      Animated.parallel([
        Animated.spring(cardScale, {
          toValue: 1,
          bounciness: 10,
          speed: 12,
          useNativeDriver: true,
        }),
        Animated.timing(cardOpacity, {
          toValue: 1,
          duration: 250,
          useNativeDriver: true,
        }),
      ]).start(() => {
        // Sequential star bounce sequence
        Animated.stagger(220, [
          Animated.spring(star1Scale, { toValue: 1, bounciness: 14, speed: 12, useNativeDriver: true }),
          Animated.spring(star2Scale, { toValue: 1, bounciness: 14, speed: 12, useNativeDriver: true }),
          Animated.spring(star3Scale, { toValue: 1, bounciness: 14, speed: 12, useNativeDriver: true }),
        ]).start();
      });
    }
  }, [visible, cardScale, cardOpacity, star1Scale, star2Scale, star3Scale]);

  if (!visible) return null;

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.backdrop}>
        {/* Confetti Particle Layer */}
        <Confetti />

        {/* Modal Container */}
        <Animated.View
          style={[
            styles.animatedWrapper,
            {
              transform: [{ scale: cardScale }],
              opacity: cardOpacity,
            },
          ]}
        >
          <Card style={styles.modalCard}>
            <Text style={styles.badge}>VICTORY!</Text>
            <Text style={styles.title}>LEVEL {levelId} COMPLETE</Text>

            {/* Sequential Animated Stars */}
            <View style={styles.starsRow}>
              {/* Star 1 */}
              <Animated.View style={{ transform: [{ scale: star1Scale }] }}>
                <GameIcon
                  name="star"
                  size={36}
                  color={stars >= 1 ? '#FBBF24' : '#475569'}
                  style={styles.starIcon}
                />
              </Animated.View>

              {/* Star 2 */}
              <Animated.View style={{ transform: [{ scale: star2Scale }] }}>
                <GameIcon
                  name="star"
                  size={44}
                  color={stars >= 2 ? '#FBBF24' : '#475569'}
                  style={styles.starIcon}
                />
              </Animated.View>

              {/* Star 3 */}
              <Animated.View style={{ transform: [{ scale: star3Scale }] }}>
                <GameIcon
                  name="star"
                  size={36}
                  color={stars >= 3 ? '#FBBF24' : '#475569'}
                  style={styles.starIcon}
                />
              </Animated.View>
            </View>

            {/* Performance Stats */}
            <View style={styles.statsCard}>
              <View style={styles.statItem}>
                <Text style={styles.statLabel}>MOVES TAKEN</Text>
                <Text style={styles.statValue}>{moves}</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statItem}>
                <Text style={styles.statLabel}>STARS EARNED</Text>
                <Text style={styles.statValue}>{stars} / 3</Text>
              </View>
            </View>

            {/* Action Buttons */}
            <View style={styles.actions}>
              {!isFinalLevel ? (
                <GameButton
                  title="NEXT LEVEL"
                  variant="primary"
                  size="lg"
                  icon="play"
                  onPress={onNextLevel}
                />
              ) : (
                <GameButton
                  title="ALL LEVELS CLEARED!"
                  variant="primary"
                  size="lg"
                  icon="check"
                  onPress={onHome}
                />
              )}

              <GameButton
                title="REPLAY LEVEL"
                variant="secondary"
                size="md"
                icon="refresh"
                onPress={onReplay}
              />

              <GameButton
                title="HOME"
                variant="ghost"
                size="md"
                onPress={onHome}
              />
            </View>
          </Card>
        </Animated.View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing.lg,
  },
  animatedWrapper: {
    width: '100%',
    maxWidth: 400,
  },
  modalCard: {
    width: '100%',
    alignItems: 'center',
    padding: Spacing.xl,
    backgroundColor: '#1E293B',
    borderColor: '#38BDF8',
    borderWidth: 2,
    borderRadius: BorderRadius.xl,
    gap: Spacing.md,
  },
  badge: {
    fontSize: 12,
    fontWeight: '800',
    color: '#38BDF8',
    letterSpacing: 2.5,
  },
  title: {
    fontSize: 26,
    fontWeight: '900',
    color: '#F8FAFC',
    letterSpacing: 1,
    textAlign: 'center',
  },
  starsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: Spacing.xs,
  },
  starIcon: {
    marginHorizontal: 8,
  },
  statsCard: {
    flexDirection: 'row',
    width: '100%',
    backgroundColor: '#0F172A',
    borderRadius: BorderRadius.md,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    justifyContent: 'space-around',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statDivider: {
    width: 1,
    height: 32,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  statLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: '#94A3B8',
    letterSpacing: 1,
    marginBottom: 4,
  },
  statValue: {
    fontSize: 20,
    fontWeight: '800',
    color: '#F8FAFC',
  },
  actions: {
    width: '100%',
    gap: Spacing.xs,
    marginTop: Spacing.xs,
  },
});
