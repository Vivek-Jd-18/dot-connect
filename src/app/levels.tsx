import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { GameButton } from '../components/ui/GameButton';
import { GameIcon } from '../components/ui/GameIcon';
import { Card } from '../components/ui/Card';
import { useGameProgress } from '../hooks/useGameProgress';
import { getAllLevels, LevelWithSolution } from '../levels/levelRegistry';
import { TOTAL_LEVELS, Spacing, MaxContentWidth, BorderRadius } from '../constants/theme';
import { ThemeColors } from '../constants/colors';
import { GridDimension } from '../types/game';

type FilterTab = 'all' | 5 | 6 | 7 | 8;

export default function LevelsScreen() {
  const router = useRouter();
  const { progress } = useGameProgress();
  const [activeFilter, setActiveFilter] = useState<FilterTab>('all');

  const allLevels = useMemo(() => getAllLevels(), []);

  const filteredLevels = useMemo(() => {
    if (activeFilter === 'all') return allLevels;
    return allLevels.filter((lvl) => lvl.gridSize === activeFilter);
  }, [allLevels, activeFilter]);

  const completedCount = useMemo(() => {
    return Object.values(progress.levels).filter((l) => l.completed).length;
  }, [progress.levels]);

  const handleSelectLevel = (lvlId: number) => {
    if (lvlId > progress.highestUnlockedLevel) return;
    router.push({
      pathname: '/game',
      params: { levelId: lvlId.toString() },
    });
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
          <Text style={styles.headerTitle}>SELECT LEVEL</Text>
          <View style={styles.headerRightPlaceholder} />
        </View>

        {/* Progress Summary Card */}
        <Card style={styles.summaryCard}>
          <View style={styles.summaryItem}>
            <Text style={styles.summaryLabel}>COMPLETED</Text>
            <Text style={styles.summaryValue}>
              {completedCount} <Text style={styles.summaryMuted}>/ {TOTAL_LEVELS}</Text>
            </Text>
          </View>
          <View style={styles.summaryDivider} />
          <View style={styles.summaryItem}>
            <Text style={styles.summaryLabel}>TOTAL STARS</Text>
            <View style={styles.starsSummaryRow}>
              <GameIcon name="star" size={16} color="#FBBF24" style={styles.summaryStarIcon} />
              <Text style={styles.summaryValue}>
                {progress.totalStars} <Text style={styles.summaryMuted}>/ {TOTAL_LEVELS * 3}</Text>
              </Text>
            </View>
          </View>
        </Card>

        {/* Grid Dimension Filter Tabs */}
        <View style={styles.tabsContainer}>
          {(['all', 5, 6, 7, 8] as const).map((tab) => {
            const isSelected = activeFilter === tab;
            const label = tab === 'all' ? 'ALL' : `${tab}×${tab}`;
            return (
              <Pressable
                key={tab.toString()}
                onPress={() => setActiveFilter(tab)}
                style={[styles.tabButton, isSelected && styles.tabButtonActive]}
              >
                <Text style={[styles.tabText, isSelected && styles.tabTextActive]}>
                  {label}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {/* Levels Grid */}
        <ScrollView
          contentContainerStyle={styles.scrollList}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.grid}>
            {filteredLevels.map((lvl) => {
              const isUnlocked = lvl.id <= progress.highestUnlockedLevel;
              const isCurrent = lvl.id === progress.currentLevel && isUnlocked;
              const levelProgress = progress.levels[lvl.id];
              const stars = levelProgress?.stars ?? 0;

              return (
                <Pressable
                  key={lvl.id}
                  disabled={!isUnlocked}
                  onPress={() => handleSelectLevel(lvl.id)}
                  style={[
                    styles.levelCard,
                    isUnlocked ? styles.unlockedCard : styles.lockedCard,
                    isCurrent && styles.currentCard,
                  ]}
                >
                  {isUnlocked ? (
                    <>
                      <Text style={[styles.levelNumber, isCurrent && styles.currentLevelNumber]}>
                        {lvl.id}
                      </Text>
                      <Text style={styles.sizeSubtext}>{lvl.gridSize}×{lvl.gridSize}</Text>
                      <View style={styles.starsRow}>
                        {[1, 2, 3].map((starIdx) => (
                          <GameIcon
                            key={starIdx}
                            name="star"
                            size={10}
                            color={starIdx <= stars ? '#FBBF24' : '#334155'}
                          />
                        ))}
                      </View>
                    </>
                  ) : (
                    <>
                      <GameIcon name="lock" size={16} color="#64748B" />
                      <Text style={styles.lockedNumber}>{lvl.id}</Text>
                    </>
                  )}
                </Pressable>
              );
            })}
          </View>
        </ScrollView>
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
    paddingHorizontal: Spacing.md,
    alignItems: 'center',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    maxWidth: MaxContentWidth,
    paddingVertical: Spacing.sm,
  },
  backButton: {
    width: 86,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '900',
    color: '#F8FAFC',
    letterSpacing: 1,
  },
  headerRightPlaceholder: {
    width: 86,
  },
  summaryCard: {
    flexDirection: 'row',
    width: '100%',
    maxWidth: MaxContentWidth,
    backgroundColor: '#1E293B',
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
    justifyContent: 'space-around',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  summaryItem: {
    alignItems: 'center',
    flex: 1,
  },
  summaryDivider: {
    width: 1,
    height: 30,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  summaryLabel: {
    fontSize: 9,
    fontWeight: '800',
    color: '#94A3B8',
    letterSpacing: 1,
    marginBottom: 2,
  },
  summaryValue: {
    fontSize: 16,
    fontWeight: '800',
    color: '#F8FAFC',
  },
  summaryMuted: {
    fontSize: 12,
    color: '#64748B',
    fontWeight: '600',
  },
  starsSummaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  summaryStarIcon: {
    marginRight: 4,
  },
  tabsContainer: {
    flexDirection: 'row',
    width: '100%',
    maxWidth: MaxContentWidth,
    backgroundColor: '#0F172A',
    borderRadius: BorderRadius.md,
    padding: 3,
    marginBottom: Spacing.md,
    borderWidth: 1,
    borderColor: '#334155',
  },
  tabButton: {
    flex: 1,
    paddingVertical: 7,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: BorderRadius.sm,
  },
  tabButtonActive: {
    backgroundColor: '#38BDF8',
  },
  tabText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#94A3B8',
  },
  tabTextActive: {
    color: '#0F172A',
  },
  scrollList: {
    width: '100%',
    maxWidth: MaxContentWidth,
    alignItems: 'center',
    paddingBottom: Spacing.xxl,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    justifyContent: 'center',
  },
  levelCard: {
    width: 68,
    height: 72,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
  },
  unlockedCard: {
    backgroundColor: '#1E293B',
    borderColor: '#334155',
  },
  currentCard: {
    borderColor: '#38BDF8',
    backgroundColor: '#0B2347',
    shadowColor: '#38BDF8',
    shadowOpacity: 0.5,
    shadowRadius: 6,
    elevation: 5,
  },
  lockedCard: {
    backgroundColor: '#0B1120',
    borderColor: '#1E293B',
    opacity: 0.55,
  },
  levelNumber: {
    fontSize: 18,
    fontWeight: '900',
    color: '#F8FAFC',
  },
  currentLevelNumber: {
    color: '#38BDF8',
  },
  lockedNumber: {
    fontSize: 10,
    fontWeight: '600',
    color: '#64748B',
    marginTop: 2,
  },
  sizeSubtext: {
    fontSize: 9,
    fontWeight: '700',
    color: '#64748B',
    marginTop: -1,
  },
  starsRow: {
    flexDirection: 'row',
    gap: 2,
    marginTop: 3,
  },
});
