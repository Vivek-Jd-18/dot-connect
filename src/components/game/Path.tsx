import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Path as PathType } from '../../types/game';
import { DotColors } from '../../constants/colors';

interface PathProps {
  path: PathType;
  cellSize: number;
}

export const Path: React.FC<PathProps> = ({ path, cellSize }) => {
  const { coordinates, color } = path;
  if (coordinates.length < 1) {
    return null;
  }

  const hex = DotColors[color] ?? '#FFFFFF';
  const lineWidth = Math.round(cellSize * 0.38);
  const halfCell = cellSize / 2;
  const halfLine = lineWidth / 2;

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      {/* 1. Connecting line segments between adjacent coordinates */}
      {coordinates.slice(0, -1).map((from, idx) => {
        const to = coordinates[idx + 1];
        const isHorizontal = from.row === to.row;

        if (isHorizontal) {
          const minCol = Math.min(from.col, to.col);
          const left = minCol * cellSize + halfCell;
          const top = from.row * cellSize + halfCell - halfLine;
          return (
            <View
              key={`h-${idx}`}
              style={[
                styles.segment,
                {
                  left,
                  top,
                  width: cellSize,
                  height: lineWidth,
                  backgroundColor: hex,
                  borderRadius: halfLine,
                },
              ]}
            />
          );
        } else {
          // Vertical segment
          const minRow = Math.min(from.row, to.row);
          const left = from.col * cellSize + halfCell - halfLine;
          const top = minRow * cellSize + halfCell;
          return (
            <View
              key={`v-${idx}`}
              style={[
                styles.segment,
                {
                  left,
                  top,
                  width: lineWidth,
                  height: cellSize,
                  backgroundColor: hex,
                  borderRadius: halfLine,
                },
              ]}
            />
          );
        }
      })}

      {/* 2. Circular joints at each coordinate for seamless rounded bends and caps */}
      {coordinates.map((coord, idx) => {
        const left = coord.col * cellSize + halfCell - halfLine;
        const top = coord.row * cellSize + halfCell - halfLine;
        return (
          <View
            key={`joint-${idx}`}
            style={[
              styles.joint,
              {
                left,
                top,
                width: lineWidth,
                height: lineWidth,
                borderRadius: halfLine,
                backgroundColor: hex,
              },
            ]}
          />
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  segment: {
    position: 'absolute',
    zIndex: 5,
  },
  joint: {
    position: 'absolute',
    zIndex: 6,
  },
});
