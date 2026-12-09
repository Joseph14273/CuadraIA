import React from 'react';
import { View, Pressable, StyleSheet } from 'react-native';
import { colors } from '../theme/colors';
import { hitTargets, radius, spacing } from '../theme/spacing';
import { AppText } from './AppText';

interface StepperControlProps {
  value: number;
  onDecrement: () => void;
  onIncrement: () => void;
  decrementLabel?: string;
  incrementLabel?: string;
  min?: number;
}

export function StepperControl({
  value,
  onDecrement,
  onIncrement,
  decrementLabel = '- 1',
  incrementLabel = '+ 1',
  min = 0,
}: StepperControlProps) {
  const canDecrement = value > min;

  return (
    <View style={styles.container}>
      <Pressable
        onPress={onDecrement}
        disabled={!canDecrement}
        style={({ pressed }) => [
          styles.btn,
          styles.minusBtn,
          { opacity: !canDecrement ? 0.4 : pressed ? 0.8 : 1 },
        ]}
      >
        <AppText variant="body" bold color={colors.textPrimary} tabular>
          {decrementLabel}
        </AppText>
      </Pressable>

      <AppText variant="subtitle" bold tabular style={styles.valueText}>
        {value}
      </AppText>

      <Pressable
        onPress={onIncrement}
        style={({ pressed }) => [
          styles.btn,
          styles.plusBtn,
          { opacity: pressed ? 0.85 : 1 },
        ]}
      >
        <AppText variant="body" bold color={colors.onDark} tabular>
          {incrementLabel}
        </AppText>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  btn: {
    minWidth: hitTargets.stepperButton + 12,
    height: hitTargets.stepperButton,
    paddingHorizontal: spacing.sm,
    borderRadius: radius.md,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  minusBtn: {
    backgroundColor: colors.surfacePlomo,
    borderColor: colors.borderPlomo,
  },
  plusBtn: {
    backgroundColor: colors.espresso,
    borderColor: colors.espresso,
  },
  valueText: {
    minWidth: 32,
    textAlign: 'center',
  },
});