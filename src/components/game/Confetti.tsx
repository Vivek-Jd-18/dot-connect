import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated, Dimensions } from 'react-native';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

const CONFETTI_COLORS = [
  '#FF4757',
  '#2ED573',
  '#1E90FF',
  '#FFA502',
  '#9B51E0',
  '#FD79A8',
  '#FBBF24',
];

interface Particle {
  id: number;
  x: number;
  size: number;
  color: string;
  fallAnim: Animated.Value;
  spinAnim: Animated.Value;
  swayAnim: Animated.Value;
  duration: number;
  delay: number;
}

export const Confetti: React.FC = () => {
  const particles = useRef<Particle[]>(
    Array.from({ length: 28 }).map((_, i) => ({
      id: i,
      x: Math.random() * SCREEN_WIDTH,
      size: Math.random() * 8 + 6,
      color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
      fallAnim: new Animated.Value(0),
      spinAnim: new Animated.Value(0),
      swayAnim: new Animated.Value(0),
      duration: Math.random() * 2000 + 2000,
      delay: Math.random() * 600,
    }))
  ).current;

  useEffect(() => {
    const runningAnimations = particles.map((p) => {
      const anim = Animated.loop(
        Animated.sequence([
          Animated.delay(p.delay),
          Animated.parallel([
            Animated.timing(p.fallAnim, {
              toValue: 1,
              duration: p.duration,
              useNativeDriver: true,
            }),
            Animated.timing(p.spinAnim, {
              toValue: 1,
              duration: p.duration * 0.8,
              useNativeDriver: true,
            }),
            Animated.timing(p.swayAnim, {
              toValue: 1,
              duration: p.duration * 0.5,
              useNativeDriver: true,
            }),
          ]),
        ])
      );
      anim.start();
      return anim;
    });

    return () => {
      // Clean up and stop all active particle loops on unmount
      runningAnimations.forEach((a) => a.stop());
    };
  }, [particles]);

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      {particles.map((p) => {
        const translateY = p.fallAnim.interpolate({
          inputRange: [0, 1],
          outputRange: [-40, SCREEN_HEIGHT + 40],
        });

        const translateX = p.swayAnim.interpolate({
          inputRange: [0, 0.5, 1],
          outputRange: [p.x, p.x + 25, p.x - 20],
        });

        const rotate = p.spinAnim.interpolate({
          inputRange: [0, 1],
          outputRange: ['0deg', '720deg'],
        });

        return (
          <Animated.View
            key={p.id}
            style={[
              styles.particle,
              {
                width: p.size,
                height: p.size * 1.5,
                backgroundColor: p.color,
                transform: [{ translateX }, { translateY }, { rotate }],
              },
            ]}
          />
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  particle: {
    position: 'absolute',
    borderRadius: 2,
    top: 0,
    left: 0,
    opacity: 0.9,
  },
});
