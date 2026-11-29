import React from 'react';
import { View, StyleSheet } from 'react-native';

interface GameBannerAdProps {
  style?: any;
}

export const GameBannerAd: React.FC<GameBannerAdProps> = () => {
  // Advertisements are not rendered on web
  return null;
};
