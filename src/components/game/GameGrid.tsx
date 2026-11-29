import React, { useCallback, useMemo, useRef } from 'react';
import { View, StyleSheet, Animated, PanResponder, GestureResponderEvent } from 'react-native';
import { Coordinate, DotColorId, PuzzleGameState } from '../../types/game';
import { areCoordsEqual, isInBounds } from '../../engine/coordinateUtils';
import { PuzzleEngine } from '../../engine/puzzleEngine';
import { GridCell } from './GridCell';
import { Dot } from './Dot';
import { Path } from './Path';
import { Shadows } from '../../constants/theme';
import { soundHaptics } from '../../services/soundHaptics';

interface GameGridProps {
  engine: PuzzleEngine;
  state: PuzzleGameState;
  hintedColor?: DotColorId | null;
  gridSizePx: number;
  soundEnabled?: boolean;
  vibrationEnabled?: boolean;
  disabled?: boolean;
  onMistake?: () => void;
}

export const GameGrid: React.FC<GameGridProps> = ({
  engine,
  state,
  hintedColor,
  gridSizePx,
  soundEnabled = true,
  vibrationEnabled = true,
  disabled = false,
  onMistake,
}) => {
  const { gridSize, pairs, paths, activePath } = state;
  const cellSize = gridSizePx / gridSize;

  const lastCellRef = useRef<Coordinate | null>(null);
  const dragMistakeTriggeredRef = useRef(false);
  const shakeAnim = useRef(new Animated.Value(0)).current;

  /**
   * Micro-shake animation on grid when player attempts an illegal move or touch
   */
  const triggerShake = useCallback(() => {
    try {
      Animated.sequence([
        Animated.timing(shakeAnim, { toValue: -5, duration: 35, useNativeDriver: true }),
        Animated.timing(shakeAnim, { toValue: 5, duration: 35, useNativeDriver: true }),
        Animated.timing(shakeAnim, { toValue: -3, duration: 30, useNativeDriver: true }),
        Animated.timing(shakeAnim, { toValue: 3, duration: 30, useNativeDriver: true }),
        Animated.timing(shakeAnim, { toValue: 0, duration: 30, useNativeDriver: true }),
      ]).start();
    } catch {
      // safe animation fallback
    }
  }, [shakeAnim]);

  /**
   * Translates pixel offset relative to the grid into a grid row & column.
   */
  const pointToCoord = useCallback(
    (x: number, y: number): Coordinate | null => {
      if (x < 0 || y < 0 || x >= gridSizePx || y >= gridSizePx) {
        return null;
      }
      const col = Math.floor(x / cellSize);
      const row = Math.floor(y / cellSize);
      const coord: Coordinate = { row, col };
      if (isInBounds(coord, gridSize)) {
        return coord;
      }
      return null;
    },
    [cellSize, gridSize, gridSizePx]
  );

  /**
   * Steps cell-by-cell between two coordinates so fast gestures do not skip cells.
   */
  const processInterpolatedMovement = useCallback(
    (from: Coordinate, to: Coordinate) => {
      let r = from.row;
      let c = from.col;

      while (r !== to.row || c !== to.col) {
        // Orthogonal single step: advance row first, then col
        if (r < to.row) r++;
        else if (r > to.row) r--;
        else if (c < to.col) c++;
        else if (c > to.col) c--;

        const nextStep: Coordinate = { row: r, col: c };
        const completedBefore = engine.getState().completedColors.size;
        const ok = engine.extendPath(nextStep);
        if (!ok) {
          // If rejected (hit collision or unrelated dot), provide tactile + audio feedback and micro-shake
          triggerShake();
          soundHaptics.playInvalid(soundEnabled);
          soundHaptics.vibrateInvalid(vibrationEnabled);

          // Continuous invalid drag counts as ONE mistake
          if (!dragMistakeTriggeredRef.current) {
            dragMistakeTriggeredRef.current = true;
            onMistake?.();
          }
          break;
        } else {
          const completedAfter = engine.getState().completedColors.size;
          if (completedAfter > completedBefore) {
            // New dot connection completed on ascending musical scale!
            soundHaptics.playConnect(completedAfter, soundEnabled);
            soundHaptics.vibrateConnect(vibrationEnabled);
          }
        }
      }
    },
    [engine, soundEnabled, triggerShake, vibrationEnabled]
  );

  const handleTouchStart = useCallback(
    (x: number, y: number) => {
      try {
        const coord = pointToCoord(x, y);
        if (coord) {
          lastCellRef.current = coord;
          const ok = engine.startPath(coord);
          if (!ok) {
            triggerShake();
            soundHaptics.playInvalid(soundEnabled);
            soundHaptics.vibrateInvalid(vibrationEnabled);

            if (!dragMistakeTriggeredRef.current) {
              dragMistakeTriggeredRef.current = true;
              onMistake?.();
            }
          }
        }
      } catch (err) {
        console.warn('[GameGrid] Error in handleTouchStart:', err);
      }
    },
    [engine, onMistake, pointToCoord, soundEnabled, triggerShake, vibrationEnabled]
  );

  const handleTouchMove = useCallback(
    (x: number, y: number) => {
      try {
        const targetCoord = pointToCoord(x, y);
        if (!targetCoord) return;

        const last = lastCellRef.current;
        if (!last || areCoordsEqual(last, targetCoord)) {
          return;
        }

        // Step cell-by-cell
        processInterpolatedMovement(last, targetCoord);
        lastCellRef.current = targetCoord;
      } catch (err) {
        console.warn('[GameGrid] Error in handleTouchMove:', err);
      }
    },
    [pointToCoord, processInterpolatedMovement]
  );

  const handleTouchEnd = useCallback(() => {
    try {
      lastCellRef.current = null;
      dragMistakeTriggeredRef.current = false;
      engine.endPath();
    } catch (err) {
      console.warn('[GameGrid] Error in handleTouchEnd:', err);
    }
  }, [engine]);

  // Pure JavaScript Thread PanResponder (100% crash-proof across all native and Expo environments)
  const panResponder = useMemo(
    () =>
      PanResponder.create({
        onStartShouldSetPanResponder: () => !disabled,
        onMoveShouldSetPanResponder: () => !disabled,
        onPanResponderGrant: (evt: GestureResponderEvent) => {
          if (disabled) return;
          dragMistakeTriggeredRef.current = false;
          const { locationX, locationY } = evt.nativeEvent;
          handleTouchStart(locationX, locationY);
        },
        onPanResponderMove: (evt: GestureResponderEvent) => {
          if (disabled) return;
          const { locationX, locationY } = evt.nativeEvent;
          handleTouchMove(locationX, locationY);
        },
        onPanResponderRelease: () => {
          handleTouchEnd();
        },
        onPanResponderTerminate: () => {
          handleTouchEnd();
        },
      }),
    [disabled, handleTouchEnd, handleTouchMove, handleTouchStart]
  );

  return (
    <Animated.View
      {...panResponder.panHandlers}
      style={[
        styles.gridContainer,
        Shadows.soft,
        {
          width: gridSizePx,
          height: gridSizePx,
          transform: [{ translateX: shakeAnim }],
        },
      ]}
    >
      {/* 1. Grid Background Tiles */}
      {Array.from({ length: gridSize }).map((_, r) =>
        Array.from({ length: gridSize }).map((__, c) => (
          <GridCell
            key={`cell-${r}-${c}`}
            row={r}
            col={c}
            cellSize={cellSize}
          />
        ))
      )}

      {/* 2. Committed Paths */}
      {Object.keys(paths).map((colorKey) => {
        const path = paths[colorKey];
        if (!path) return null;
        return <Path key={`path-${colorKey}`} path={path} cellSize={cellSize} />;
      })}

      {/* 3. Active in-flight Path */}
      {activePath && (
        <Path key={`active-${activePath.color}`} path={activePath} cellSize={cellSize} />
      )}

      {/* 4. Dots (endpoints) */}
      {pairs.map((pair) => {
        const isHinted = hintedColor === pair.color;
        const isCompleted = state.completedColors.has(pair.color);
        return (
          <React.Fragment key={`pair-${pair.id}`}>
            {/* Start dot */}
            <View
              pointerEvents="none"
              style={[
                styles.dotCellWrapper,
                {
                  left: pair.start.col * cellSize,
                  top: pair.start.row * cellSize,
                  width: cellSize,
                  height: cellSize,
                },
              ]}
            >
              <Dot
                color={pair.color}
                cellSize={cellSize}
                isHinted={isHinted}
                isCompleted={isCompleted}
              />
            </View>

            {/* End dot */}
            <View
              pointerEvents="none"
              style={[
                styles.dotCellWrapper,
                {
                  left: pair.end.col * cellSize,
                  top: pair.end.row * cellSize,
                  width: cellSize,
                  height: cellSize,
                },
              ]}
            >
              <Dot
                color={pair.color}
                cellSize={cellSize}
                isHinted={isHinted}
                isCompleted={isCompleted}
              />
            </View>
          </React.Fragment>
        );
      })}
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  gridContainer: {
    backgroundColor: '#0B1120',
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: '#334155',
    position: 'relative',
    alignSelf: 'center',
  },
  dotCellWrapper: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
