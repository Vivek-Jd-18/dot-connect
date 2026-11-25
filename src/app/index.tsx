import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Logo } from '../components/home/Logo';
import { ProgressIndicator } from '../components/ui/ProgressIndicator';
import { GameButton } from '../components/ui/GameButton';
import { useGameProgress } from '../hooks/useGameProgress';
import { Spacing, MaxContentWidth } from '../constants/theme';
import { ThemeColors } from '../constants/colors';

export default function HomeScreen() {
  const router = useRouter();
  const { progress } = useGameProgress();

  const handlePlayPress = () => {
    router.push({
      pathname: '/game',
      params: { levelId: progress.currentLevel.toString() },
    });
  };

  const handleLevelsPress = () => {
    router.push('/levels');
  };

  const handleSettingsPress = () => {
    router.push('/settings');
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom', 'left', 'right']}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        bounces={false}
      >
        <View style={styles.container}>
          {/* Logo & Branding */}
          <Logo />

          {/* Player Progress Summary */}
          <View style={styles.progressContainer}>
            <ProgressIndicator
              highestUnlockedLevel={progress.highestUnlockedLevel}
              totalStars={progress.totalStars}
            />
          </View>

          {/* Primary Action Buttons */}
          <View style={styles.actionsContainer}>
            <GameButton
              title={progress.highestUnlockedLevel > 1 ? `CONTINUE (LVL ${progress.currentLevel})` : 'PLAY GAME'}
              subtitle="Connect matching dots"
              variant="primary"
              size="lg"
              icon="play"
              onPress={handlePlayPress}
            />

            <GameButton
              title="LEVELS"
              subtitle="50 handcrafted puzzle grids"
              variant="secondary"
              size="md"
              icon="levels"
              onPress={handleLevelsPress}
            />

            <GameButton
              title="SETTINGS"
              subtitle="Audio, vibration & preferences"
              variant="accent"
              size="md"
              icon="settings"
              onPress={handleSettingsPress}
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: ThemeColors.dark.background,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.lg,
  },
  container: {
    width: '100%',
    maxWidth: MaxContentWidth,
    alignItems: 'center',
    gap: Spacing.lg,
  },
  progressContainer: {
    width: '100%',
  },
  actionsContainer: {
    width: '100%',
    gap: Spacing.sm,
  },
});
