import React, { useEffect, useMemo, useRef, useState } from 'react';
import { View, StyleSheet, useWindowDimensions, Text } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PuzzleEngine } from '../engine/puzzleEngine';
import { getLevelById } from '../levels/levelRegistry';
import { getNextHint, HintInfo } from '../engine/hintEngine';
import { calculateStarRating } from '../engine/starRating';
import { soundHaptics } from '../services/soundHaptics';
import { GameGrid } from '../components/game/GameGrid';
import { GameHeader } from '../components/game/GameHeader';
import { GameControls } from '../components/game/GameControls';
import { VictoryOverlay } from '../components/game/VictoryOverlay';
import { HintAdModal } from '../components/game/HintAdModal';
import { adService } from '../services/adService';
import { useGameProgress } from '../hooks/useGameProgress';
import { ThemeColors } from '../constants/colors';
import { Spacing, MaxContentWidth, TOTAL_LEVELS } from '../constants/theme';

export default function GameScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ levelId?: string }>();
  const levelId = Number(params.levelId) || 1;

  const { progress, completeLevel, setCurrentLevel } = useGameProgress();
  const { width: windowWidth, height: windowHeight } = useWindowDimensions();

  // Load level configuration from registry
  const level = useMemo(() => getLevelById(levelId), [levelId]);

  // Instantiate engine for the current level
  const engine = useMemo(() => new PuzzleEngine(level), [level]);
  const [gameState, setGameState] = useState(() => engine.getState());
  const [hint, setHint] = useState<HintInfo | null>(null);
  const [victoryHandled, setVictoryHandled] = useState(false);
  const [earnedStars, setEarnedStars] = useState(3);

  // Rewarded hint modal state
  const [hintModalVisible, setHintModalVisible] = useState(false);
  const [isAdLoading, setIsAdLoading] = useState(false);
  const [adError, setAdError] = useState<string | null>(null);

  const victoryTriggeredRef = useRef(false);

  // Synchronize state when level changes
  useEffect(() => {
    victoryTriggeredRef.current = false;
    setVictoryHandled(false);
    setHint(null);
    setHintModalVisible(false);
    setIsAdLoading(false);
    setAdError(null);
    setGameState(engine.getState());
    setCurrentLevel(level.id);
  }, [engine, level.id, setCurrentLevel]);

  // Subscribe to engine state updates
  useEffect(() => {
    const unsubscribe = engine.subscribe((newState) => {
      setGameState({ ...newState });

      // Clear active hint once the hinted color is connected
      if (hint && newState.completedColors.has(hint.color)) {
        setHint(null);
      }
    });

    return unsubscribe;
  }, [engine, hint]);

  // Handle victory detection exactly once
  useEffect(() => {
    if (gameState.isWon && !victoryTriggeredRef.current) {
      victoryTriggeredRef.current = true;
      setVictoryHandled(true);

      const optimalMoves = level.optimalMoves || level.pairs.length;
      const stars = calculateStarRating(gameState.movesCount, optimalMoves);
      setEarnedStars(stars);

      // Audio & Haptic celebration
      soundHaptics.playVictory(progress.settings.soundEnabled);
      soundHaptics.vibrateVictory(progress.settings.vibrationEnabled);

      // Persist progress against the current level
      completeLevel(level.id, stars, gameState.movesCount);

      // Record completed level for interstitial ad pacing
      adService.recordLevelCompleted();
    }
  }, [gameState.isWon, gameState.movesCount, level, progress.settings, completeLevel]);

  // Dynamic responsive grid dimension (maintains 1:1 aspect ratio)
  const availableGridWidth = Math.min(
    windowWidth - Spacing.md * 2,
    MaxContentWidth,
    windowHeight * 0.52
  );
  const gridSizePx = Math.floor(availableGridWidth);

  // Control handlers
  const handleUndo = () => {
    engine.undo();
  };

  const handleReset = () => {
    setHint(null);
    victoryTriggeredRef.current = false;
    setVictoryHandled(false);
    engine.reset();
  };

  const handleHint = () => {
    setAdError(null);
    setHintModalVisible(true);
  };

  const handleWatchAdForHint = () => {
    setIsAdLoading(true);
    setAdError(null);

    adService.showRewardedForHint({
      onRewardEarned: () => {
        const nextHint = getNextHint(gameState);
        setHint(nextHint);
        soundHaptics.playConnect(1, progress.settings.soundEnabled);
        setHintModalVisible(false);
      },
      onAdClosed: () => {
        setIsAdLoading(false);
      },
      onError: (errMsg) => {
        setIsAdLoading(false);
        setAdError(errMsg);
      },
    });
  };

  const handleNextLevel = () => {
    const proceed = () => {
      victoryTriggeredRef.current = false;
      setVictoryHandled(false);
      if (level.id < TOTAL_LEVELS) {
        router.replace({
          pathname: '/game',
          params: { levelId: (level.id + 1).toString() },
        });
      } else {
        router.replace('/levels');
      }
    };

    // Show interstitial at natural break if frequency criteria are met
    adService.showInterstitialIfEligible(proceed);
  };

  const handleReplay = () => {
    handleReset();
  };

  const handleHome = () => {
    router.replace('/');
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom', 'left', 'right']}>
      <View style={styles.container}>
        {/* Header */}
        <GameHeader
          levelId={level.id}
          difficulty={level.difficulty}
          movesCount={gameState.movesCount}
          stars={earnedStars}
          onBack={() => router.back()}
        />

        {/* Optional Hint message */}
        {hint && (
          <View style={styles.hintBanner}>
            <Text style={styles.hintText}>{hint.message}</Text>
          </View>
        )}

        {/* Interactive Touch Grid */}
        <View style={styles.gridWrapper}>
          <GameGrid
            key={`grid-${level.id}`}
            engine={engine}
            state={gameState}
            hintedColor={hint?.color ?? null}
            gridSizePx={gridSizePx}
            soundEnabled={progress.settings.soundEnabled}
            vibrationEnabled={progress.settings.vibrationEnabled}
          />
        </View>

        {/* Control Buttons */}
        <View style={styles.controlsWrapper}>
          <GameControls
            canUndo={engine.canUndo()}
            onUndo={handleUndo}
            onReset={handleReset}
            onHint={handleHint}
          />
        </View>

        {/* Enhanced Victory Modal */}
        <VictoryOverlay
          visible={victoryHandled}
          levelId={level.id}
          stars={earnedStars}
          moves={gameState.movesCount}
          onNextLevel={handleNextLevel}
          onReplay={handleReplay}
          onHome={handleHome}
        />

        {/* Rewarded Hint Confirmation Modal */}
        <HintAdModal
          visible={hintModalVisible}
          isLoading={isAdLoading}
          errorMessage={adError}
          onClose={() => setHintModalVisible(false)}
          onWatchAd={handleWatchAdForHint}
        />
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
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
  },
  hintBanner: {
    backgroundColor: '#0284C7',
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderRadius: 20,
    marginBottom: 8,
  },
  hintText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 13,
    letterSpacing: 0.5,
  },
  gridWrapper: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  controlsWrapper: {
    width: '100%',
    maxWidth: MaxContentWidth,
    paddingBottom: Spacing.sm,
  },
});
