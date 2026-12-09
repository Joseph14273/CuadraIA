import React from 'react';
import { Text, TextProps, StyleSheet } from 'react-native';
import { colors } from '../theme/colors';
import { fontSizes } from '../theme/spacing';

type TextVariant = 'title' | 'subtitle' | 'body' | 'caption' | 'price';

interface AppTextProps extends TextProps {
  variant?: TextVariant;
  color?: string;
  bold?: boolean;
  tabular?: boolean;
}

export function AppText({
  variant = 'body',
  color = colors.textPrimary,
  bold = false,
  tabular = false,
  style,
  children,
  ...rest
}: AppTextProps) {
  return (
    <Text
      style={[
        styles.base,
        styles[variant],
        bold && styles.bold,
        tabular && styles.tabular,
        { color },
        style,
      ]}
      {...rest}
    >
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({
  base: {
    fontWeight: '400',
  },
  title: {
    fontSize: fontSizes.title,
    lineHeight: 34,
    fontWeight: '700',
    letterSpacing: -0.4,
  },
  subtitle: {
    fontSize: fontSizes.subtitle,
    lineHeight: 26,
    fontWeight: '600',
  },
  body: {
    fontSize: fontSizes.body,
    lineHeight: 24,
  },
  caption: {
    fontSize: fontSizes.caption,
    lineHeight: 20,
  },
  price: {
    fontSize: 22,
    lineHeight: 28,
    fontWeight: '700',
  },
  bold: {
    fontWeight: '700',
  },
  tabular: {
    fontVariant: ['tabular-nums'],
  },
});