import React, { useRef } from 'react';
import {
  Pressable,
  Text,
  StyleSheet,
  Animated,
  ViewStyle,
  TextStyle,
  Platform,
} from 'react-native';
import { BorderRadius, Shadows, Typography, Spacing } from '../../constants/theme';
import { GameIcon, IconType } from './GameIcon';
import { soundHaptics } from '../../services/soundHaptics';

export type GameButtonVariant = 'primary' | 'secondary' | 'accent' | 'danger' | 'ghost';
export type GameButtonSize = 'sm' | 'md' | 'lg';

interface GameButtonProps {
  title: string;
  onPress: () => void;
  variant?: GameButtonVariant;
  size?: GameButtonSize;
  icon?: IconType;
  disabled?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
  subtitle?: string;
}

export const GameButton: React.FC<GameButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  icon,
  disabled = false,
  style,
  textStyle,
  subtitle,
}) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    if (disabled) return;
    soundHaptics.playButton();
    Animated.spring(scaleAnim, {
      toValue: 0.95,
      useNativeDriver: true,
      speed: 24,
      bounciness: 4,
    }).start();
  };

  const handlePressOut = () => {
    if (disabled) return;
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
      speed: 16,
      bounciness: 6,
    }).start();
  };

  const colors = getVariantColors(variant, disabled);
  const sizeStyles = getSizeStyles(size);

  return (
    <Animated.View style={[{ transform: [{ scale: scaleAnim }], width: '100%' }, style]}>
      <Pressable
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        disabled={disabled}
        accessibilityRole="button"
        style={[
          styles.base,
          sizeStyles.button,
          {
            backgroundColor: colors.bg,
            borderColor: colors.border,
            borderBottomWidth: colors.bottomBorderWidth,
          },
          variant !== 'ghost' && Shadows.button,
          disabled && styles.disabled,
        ]}
      >
        {icon && (
          <GameIcon
            name={icon}
            size={size === 'lg' ? 24 : 18}
            color={colors.text}
            style={styles.icon}
          />
        )}
        <Animated.View style={styles.textContainer}>
          <Text style={[styles.title, sizeStyles.title, { color: colors.text }, textStyle]}>
            {title}
          </Text>
          {subtitle && (
            <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
              {subtitle}
            </Text>
          )}
        </Animated.View>
      </Pressable>
    </Animated.View>
  );
};

function getVariantColors(variant: GameButtonVariant, disabled: boolean) {
  if (disabled) {
    return {
      bg: '#334155',
      border: '#475569',
      bottomBorderWidth: 2,
      text: '#94A3B8',
      textSecondary: '#64748B',
    };
  }

  switch (variant) {
    case 'primary':
      return {
        bg: '#10B981', // vibrant emerald
        border: '#059669',
        bottomBorderWidth: 4,
        text: '#FFFFFF',
        textSecondary: 'rgba(255, 255, 255, 0.85)',
      };
    case 'secondary':
      return {
        bg: '#3B82F6', // vivid blue
        border: '#1D4ED8',
        bottomBorderWidth: 4,
        text: '#FFFFFF',
        textSecondary: 'rgba(255, 255, 255, 0.85)',
      };
    case 'accent':
      return {
        bg: '#8B5CF6', // purple
        border: '#6D28D9',
        bottomBorderWidth: 4,
        text: '#FFFFFF',
        textSecondary: 'rgba(255, 255, 255, 0.85)',
      };
    case 'danger':
      return {
        bg: '#EF4444',
        border: '#B91C1C',
        bottomBorderWidth: 4,
        text: '#FFFFFF',
        textSecondary: 'rgba(255, 255, 255, 0.85)',
      };
    case 'ghost':
    default:
      return {
        bg: 'transparent',
        border: '#475569',
        bottomBorderWidth: 1,
        text: '#F8FAFC',
        textSecondary: '#94A3B8',
      };
  }
}

function getSizeStyles(size: GameButtonSize) {
  switch (size) {
    case 'sm':
      return {
        button: {
          paddingVertical: Spacing.sm,
          paddingHorizontal: Spacing.md,
          borderRadius: BorderRadius.md,
        },
        title: {
          fontSize: 14,
        },
      };
    case 'lg':
      return {
        button: {
          paddingVertical: 18,
          paddingHorizontal: Spacing.xl,
          borderRadius: BorderRadius.xl,
        },
        title: {
          fontSize: 20,
          fontWeight: '800' as const,
        },
      };
    case 'md':
    default:
      return {
        button: {
          paddingVertical: 14,
          paddingHorizontal: Spacing.lg,
          borderRadius: BorderRadius.lg,
        },
        title: {
          fontSize: 16,
          fontWeight: '700' as const,
        },
      };
  }
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    minHeight: 52,
    marginVertical: 4,
  },
  icon: {
    marginRight: 10,
  },
  textContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  subtitle: {
    fontSize: 12,
    fontWeight: '500',
    marginTop: 2,
  },
  disabled: {
    opacity: 0.6,
  },
});
