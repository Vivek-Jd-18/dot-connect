import React from 'react';
import { View, Text, StyleSheet, Switch } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { GameButton } from '../components/ui/GameButton';
import { Card } from '../components/ui/Card';
import { useGameProgress } from '../hooks/useGameProgress';
import { ThemeColors } from '../constants/colors';
import { Spacing, MaxContentWidth, BorderRadius } from '../constants/theme';

export default function SettingsScreen() {
  const router = useRouter();
  const { progress, updateSettings, resetAllProgress } = useGameProgress();

  const handleToggleSound = (value: boolean) => {
    updateSettings({ soundEnabled: value });
  };

  const handleToggleVibration = (value: boolean) => {
    updateSettings({ vibrationEnabled: value });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <GameButton
            title="BACK"
            icon="arrow-left"
            variant="ghost"
            size="sm"
            onPress={() => router.back()}
            style={styles.backButton}
          />
          <Text style={styles.headerTitle}>SETTINGS</Text>
          <View style={styles.headerRightPlaceholder} />
        </View>

        <View style={styles.content}>
          <Card style={styles.sectionCard}>
            <Text style={styles.sectionTitle}>AUDIO & FEEDBACK</Text>

            <View style={styles.row}>
              <View>
                <Text style={styles.rowTitle}>Sound Effects</Text>
                <Text style={styles.rowDesc}>Chimes, connects and victory fanfares</Text>
              </View>
              <Switch
                value={progress.settings.soundEnabled}
                onValueChange={handleToggleSound}
                trackColor={{ false: '#334155', true: '#10B981' }}
                thumbColor="#FFFFFF"
              />
            </View>

            <View style={styles.divider} />

            <View style={styles.row}>
              <View>
                <Text style={styles.rowTitle}>Haptic Vibration</Text>
                <Text style={styles.rowDesc}>Tactile response on dot touch & connect</Text>
              </View>
              <Switch
                value={progress.settings.vibrationEnabled}
                onValueChange={handleToggleVibration}
                trackColor={{ false: '#334155', true: '#10B981' }}
                thumbColor="#FFFFFF"
              />
            </View>
          </Card>

          <Card style={styles.sectionCard}>
            <Text style={styles.sectionTitle}>GAME PROGRESS</Text>
            <Text style={styles.dangerDesc}>
              Resetting progress will lock all levels beyond Level 1 and reset all earned stars.
            </Text>
            <GameButton
              title="RESET PROGRESS"
              variant="danger"
              size="md"
              onPress={resetAllProgress}
            />
          </Card>

          <Card style={styles.sectionCard}>
            <Text style={styles.sectionTitle}>ABOUT</Text>
            <Text style={styles.aboutText}>DotConnect Mobile v1.0.0</Text>
            <Text style={styles.aboutSub}>Engineered with Expo & React Native</Text>
          </Card>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: ThemeColors.dark.background,
  },
  container: {
    flex: 1,
    padding: Spacing.md,
    alignItems: 'center',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    maxWidth: MaxContentWidth,
    marginBottom: Spacing.md,
  },
  backButton: {
    width: 90,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#F8FAFC',
    letterSpacing: 1,
  },
  headerRightPlaceholder: {
    width: 90,
  },
  content: {
    width: '100%',
    maxWidth: MaxContentWidth,
    gap: Spacing.md,
  },
  sectionCard: {
    gap: Spacing.sm,
    backgroundColor: '#1E293B',
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  sectionTitle: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.2,
    color: '#38BDF8',
    marginBottom: 4,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 6,
  },
  rowTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#F8FAFC',
  },
  rowDesc: {
    fontSize: 12,
    color: '#94A3B8',
    marginTop: 2,
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    marginVertical: 4,
  },
  dangerDesc: {
    fontSize: 13,
    color: '#94A3B8',
    lineHeight: 18,
    marginBottom: 6,
  },
  aboutText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#F8FAFC',
  },
  aboutSub: {
    fontSize: 12,
    color: '#64748B',
  },
});
