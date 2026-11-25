import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import { DotColorId } from '../../types/game';
import { DotColors } from '../../constants/colors';

interface DotProps {
  color: DotColorId;
  cellSize: number;
  isHinted?: boolean;
  isCompleted?: boolean;
}

export const Dot: React.FC<DotProps> = ({
  color,
  cellSize,
  isHinted = false,
  isCompleted = false,
}) => {
  const hex = DotColors[color] ?? '#FFFFFF';
  const dotSize = Math.round(cellSize * 0.58);

  const pulseAnim = useRef(new Animated.Value(1)).current;
  const connectScaleAnim = useRef(new Animated.Value(1)).current;

  // Hint pulse loop
  useEffect(() => {
    if (isHinted) {
      const loop = Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.25,
            duration: 550,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 550,
            useNativeDriver: true,
          }),
        ])
      );
      loop.start();
      return () => loop.stop();
    } else {
      pulseAnim.setValue(1);
    }
  }, [isHinted, pulseAnim]);

  // Dot connection completion celebration burst
  useEffect(() => {
    if (isCompleted) {
      Animated.sequence([
        Animated.spring(connectScaleAnim, {
          toValue: 1.2,
          speed: 20,
          bounciness: 12,
          useNativeDriver: true,
        }),
        Animated.spring(connectScaleAnim, {
          toValue: 1,
          speed: 16,
          bounciness: 6,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [isCompleted, connectScaleAnim]);

  return (
    <View style={styles.container} pointerEvents="none">
      {/* Outer subtle glow/halo ring */}
      <Animated.View
        style={[
          styles.outerRing,
          {
            width: dotSize * 1.35,
            height: dotSize * 1.35,
            borderRadius: (dotSize * 1.35) / 2,
            borderColor: hex,
            opacity: isHinted ? 0.95 : isCompleted ? 0.45 : 0.22,
            transform: [{ scale: isHinted ? pulseAnim : connectScaleAnim }],
          },
        ]}
      />

      {/* Main Solid Dot */}
      <Animated.View
        style={[
          styles.dot,
          {
            width: dotSize,
            height: dotSize,
            borderRadius: dotSize / 2,
            backgroundColor: hex,
            shadowColor: hex,
            shadowOpacity: isCompleted ? 0.85 : 0.65,
            transform: [{ scale: connectScaleAnim }],
          },
        ]}
      >
        {/* Inner specular glossy highlight */}
        <View
          style={[
            styles.highlight,
            {
              width: dotSize * 0.32,
              height: dotSize * 0.32,
              borderRadius: (dotSize * 0.32) / 2,
              top: dotSize * 0.16,
              left: dotSize * 0.18,
            },
          ]}
        />
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFill,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  outerRing: {
    position: 'absolute',
    borderWidth: 2.5,
  },
  dot: {
    justifyContent: 'center',
    alignItems: 'center',
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 4,
  },
  highlight: {
    position: 'absolute',
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
  },
});
