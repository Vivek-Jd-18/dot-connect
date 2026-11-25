import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { DotColorList } from '../../constants/colors';
import { BorderRadius } from '../../constants/theme';

export const Logo: React.FC = () => {
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.08,
          duration: 1400,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1400,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, [pulseAnim]);

  return (
    <View style={styles.container}>
      {/* Decorative connected dots banner */}
      <View style={styles.dotsPreview}>
        <View style={styles.dotLine} />
        {DotColorList.slice(0, 5).map((dot, index) => (
          <Animated.View
            key={dot.key}
            style={[
              styles.dot,
              {
                backgroundColor: dot.hex,
                shadowColor: dot.hex,
                transform: [{ scale: index === 2 ? pulseAnim : 1 }],
              },
            ]}
          >
            <View style={styles.innerDot} />
          </Animated.View>
        ))}
      </View>

      <View style={styles.titleWrapper}>
        <Text style={styles.titlePrefix}>DOT</Text>
        <Text style={styles.titleSuffix}>CONNECT</Text>
      </View>

      <Text style={styles.tagline}>CONNECT MATCHING COLORS • FILL THE GRID</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginVertical: 12,
  },
  dotsPreview: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    height: 48,
    marginBottom: 8,
    width: 220,
  },
  dotLine: {
    position: 'absolute',
    height: 4,
    width: 170,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 2,
  },
  dot: {
    width: 26,
    height: 26,
    borderRadius: 13,
    marginHorizontal: 8,
    justifyContent: 'center',
    alignItems: 'center',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.6,
    shadowRadius: 6,
    elevation: 4,
  },
  innerDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FFFFFF',
    opacity: 0.8,
  },
  titleWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  titlePrefix: {
    fontSize: 40,
    fontWeight: '900',
    color: '#38BDF8', // Sky blue
    letterSpacing: 2,
    textShadowColor: 'rgba(56, 189, 248, 0.4)',
    textShadowOffset: { width: 0, height: 3 },
    textShadowRadius: 8,
  },
  titleSuffix: {
    fontSize: 40,
    fontWeight: '900',
    color: '#F8FAFC',
    letterSpacing: 2,
  },
  tagline: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.5,
    color: '#94A3B8',
    marginTop: 6,
    textTransform: 'uppercase',
  },
});
