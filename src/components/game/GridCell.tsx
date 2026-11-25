import React from 'react';
import { View, StyleSheet } from 'react-native';
import { ThemeColors } from '../../constants/colors';

interface GridCellProps {
  row: number;
  col: number;
  cellSize: number;
}

export const GridCell: React.FC<GridCellProps> = ({ row, col, cellSize }) => {
  return (
    <View
      pointerEvents="none"
      style={[
        styles.cell,
        {
          width: cellSize,
          height: cellSize,
          left: col * cellSize,
          top: row * cellSize,
        },
      ]}
    >
      <View style={styles.cellBorder} />
    </View>
  );
};

const styles = StyleSheet.create({
  cell: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cellBorder: {
    width: '92%',
    height: '92%',
    backgroundColor: '#1E293B',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
  },
});
