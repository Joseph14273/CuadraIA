import React from 'react';
import { Pressable, StyleSheet, ActivityIndicator, ViewStyle } from 'react-native';
import { colors } from '../theme/colors';
import { hitTargets, radius, spacing } from '../theme/spacing';
import { AppText } from './AppText';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'success' | 'warning';

interface ActionButtonProps {
  label: string;
  onPress: () => void;
  variant?: ButtonVariant;
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  style?: ViewStyle;
}

export function ActionButton({
  label,
  onPress,
  variant = 'primary',
  disabled = false,
  loading = false,
  fullWidth = false,
  style,
}: ActionButtonProps) {
  const isInactive = disabled || loading;

  const paletteMap: Record<
    ButtonVariant,
    { bg: string; border: string; text: string }
  > = {
    primary: {
      bg: colors.espressoDark,
      border: colors.espressoDark,
      text: colors.onDark,
    },
    secondary: {
      bg: colors.surfacePlomo,
      border: colors.borderPlomo,
      text: colors.textPrimary,
    },
    outline: {
      bg: colors.surface,
      border: colors.borderPlomo,
      text: colors.textPrimary,
    },
    success: {
      bg: colors.successBg,
      border: colors.successBorder,
      text: colors.successText,
    },
    warning: {
      bg: colors.warningBg,
      border: colors.warningBorder,
      text: colors.warningText,
    },
  };

  const current = paletteMap[variant];

  return (
    <Pressable
      onPress={onPress}
      disabled={isInactive}
      style={({ pressed }) => [
        styles.button,
        fullWidth && styles.fullWidth,
        {
          backgroundColor: current.bg,
          borderColor: current.border,
          opacity: isInactive ? 0.5 : pressed ? 0.85 : 1,
        },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={current.text} />
      ) : (
        <AppText variant="body" bold color={current.text} numberOfLines={1}>
          {label}
        </AppText>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: hitTargets.minTouch,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.md,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fullWidth: {
    width: '100%',
  },
});