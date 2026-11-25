import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';

export type IconType =
  | 'play'
  | 'levels'
  | 'settings'
  | 'star'
  | 'check'
  | 'refresh'
  | 'undo'
  | 'arrow-left'
  | 'sound-on'
  | 'sound-off'
  | 'lock';

interface GameIconProps {
  name: IconType;
  size?: number;
  color?: string;
  style?: ViewStyle;
}

export const GameIcon: React.FC<GameIconProps> = ({
  name,
  size = 24,
  color = '#FFFFFF',
  style,
}) => {
  const s = size;

  switch (name) {
    case 'play':
      // Scalable right-pointing equilateral triangle
      return (
        <View style={[{ width: s, height: s, justifyContent: 'center', alignItems: 'center' }, style]}>
          <View
            style={{
              width: 0,
              height: 0,
              backgroundColor: 'transparent',
              borderStyle: 'solid',
              borderTopWidth: s * 0.42,
              borderBottomWidth: s * 0.42,
              borderLeftWidth: s * 0.7,
              borderTopColor: 'transparent',
              borderBottomColor: 'transparent',
              borderLeftColor: color,
              marginLeft: s * 0.12,
            }}
          />
        </View>
      );

    case 'levels':
      // 2x2 grid icon
      const dot = s * 0.34;
      const gap = s * 0.12;
      return (
        <View
          style={[
            {
              width: s,
              height: s,
              flexDirection: 'row',
              flexWrap: 'wrap',
              justifyContent: 'center',
              alignItems: 'center',
              gap,
            },
            style,
          ]}
        >
          <View style={{ width: dot, height: dot, borderRadius: dot / 2, backgroundColor: color }} />
          <View style={{ width: dot, height: dot, borderRadius: dot / 2, backgroundColor: color }} />
          <View style={{ width: dot, height: dot, borderRadius: dot / 2, backgroundColor: color }} />
          <View style={{ width: dot, height: dot, borderRadius: dot / 2, backgroundColor: color }} />
        </View>
      );

    case 'settings':
      // Stylized gear / ring with spokes
      const outerRing = s * 0.85;
      const innerHole = s * 0.4;
      return (
        <View style={[{ width: s, height: s, justifyContent: 'center', alignItems: 'center' }, style]}>
          <View
            style={{
              width: outerRing,
              height: outerRing,
              borderRadius: outerRing / 2,
              borderWidth: s * 0.16,
              borderColor: color,
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <View
              style={{
                width: innerHole,
                height: innerHole,
                borderRadius: innerHole / 2,
                backgroundColor: 'transparent',
              }}
            />
          </View>
          {/* Cross spokes */}
          <View
            style={{
              position: 'absolute',
              width: s * 0.18,
              height: s,
              backgroundColor: color,
              borderRadius: 2,
            }}
          />
          <View
            style={{
              position: 'absolute',
              width: s,
              height: s * 0.18,
              backgroundColor: color,
              borderRadius: 2,
            }}
          />
        </View>
      );

    case 'star':
      // Diamond star shape
      const starSize = s * 0.75;
      return (
        <View style={[{ width: s, height: s, justifyContent: 'center', alignItems: 'center' }, style]}>
          <View
            style={{
              width: starSize,
              height: starSize,
              backgroundColor: color,
              transform: [{ rotate: '45deg' }],
              borderRadius: starSize * 0.15,
            }}
          />
        </View>
      );

    case 'check':
      return (
        <View style={[{ width: s, height: s, justifyContent: 'center', alignItems: 'center' }, style]}>
          <View
            style={{
              width: s * 0.55,
              height: s * 0.3,
              borderLeftWidth: s * 0.16,
              borderBottomWidth: s * 0.16,
              borderColor: color,
              transform: [{ rotate: '-45deg' }],
              marginTop: -s * 0.1,
            }}
          />
        </View>
      );

    case 'arrow-left':
      return (
        <View style={[{ width: s, height: s, justifyContent: 'center', alignItems: 'center' }, style]}>
          <View
            style={{
              width: s * 0.4,
              height: s * 0.4,
              borderLeftWidth: s * 0.14,
              borderTopWidth: s * 0.14,
              borderColor: color,
              transform: [{ rotate: '-45deg' }],
              marginLeft: s * 0.15,
            }}
          />
        </View>
      );

    case 'lock':
      const lockBodyW = s * 0.65;
      const lockBodyH = s * 0.5;
      const shackle = s * 0.45;
      return (
        <View style={[{ width: s, height: s, justifyContent: 'center', alignItems: 'center' }, style]}>
          <View
            style={{
              width: shackle,
              height: shackle,
              borderWidth: s * 0.12,
              borderColor: color,
              borderTopLeftRadius: shackle / 2,
              borderTopRightRadius: shackle / 2,
              marginBottom: -s * 0.08,
            }}
          />
          <View
            style={{
              width: lockBodyW,
              height: lockBodyH,
              backgroundColor: color,
              borderRadius: 3,
            }}
          />
        </View>
      );

    case 'sound-on':
      return (
        <View style={[{ width: s, height: s, justifyContent: 'center', alignItems: 'center' }, style]}>
          <View
            style={{
              width: s * 0.35,
              height: s * 0.45,
              backgroundColor: color,
              borderRadius: 2,
            }}
          />
        </View>
      );

    case 'sound-off':
      return (
        <View style={[{ width: s, height: s, justifyContent: 'center', alignItems: 'center' }, style]}>
          <View
            style={{
              width: s * 0.35,
              height: s * 0.45,
              backgroundColor: color,
              borderRadius: 2,
              opacity: 0.4,
            }}
          />
          <View
            style={{
              position: 'absolute',
              width: s * 0.7,
              height: 2,
              backgroundColor: color,
              transform: [{ rotate: '45deg' }],
            }}
          />
        </View>
      );

    default:
      return (
        <View
          style={[
            {
              width: s * 0.6,
              height: s * 0.6,
              borderRadius: (s * 0.6) / 2,
              backgroundColor: color,
            },
            style,
          ]}
        />
      );
  }
};
