import React from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { DarkTheme, ThemeProvider } from 'expo-router';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AdMobProvider } from '../ads/AdMobProvider';

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <AdMobProvider>
          <ThemeProvider value={DarkTheme}>
            <StatusBar style="light" />
            <Stack
              screenOptions={{
                headerShown: false,
                animation: 'slide_from_right',
                contentStyle: {
                  backgroundColor: '#0F172A',
                },
              }}
            >
              <Stack.Screen name="index" />
              <Stack.Screen name="game" />
              <Stack.Screen name="levels" />
              <Stack.Screen name="settings" />
            </Stack>
          </ThemeProvider>
        </AdMobProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
