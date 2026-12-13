import React from 'react';
import { View, TextInput, TextInputProps, StyleSheet } from 'react-native';
import { Control, Controller, FieldValues, Path } from 'react-hook-form';
import { colors } from '../theme/colors';
import { hitTargets, radius, spacing } from '../theme/spacing';
import { AppText } from './AppText';

interface FormInputProps<T extends FieldValues> extends Omit<TextInputProps, 'value' | 'onChangeText'> {
  control: Control<T>;
  name: Path<T>;
  label: string;
  helperText?: string;
}

export function FormInput<T extends FieldValues>({
  control,
  name,
  label,
  helperText,
  style,
  ...inputProps
}: FormInputProps<T>) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { onChange, onBlur, value }, fieldState: { error } }) => (
        <View style={styles.wrapper}>
          <AppText variant="body" bold style={styles.label}>
            {label}
          </AppText>

          <TextInput
            value={value === undefined || value === null ? '' : String(value)}
            onChangeText={onChange}
            onBlur={onBlur}
            placeholderTextColor={colors.textMuted}
            style={[
              styles.input,
              error && styles.inputError,
              style,
            ]}
            {...inputProps}
          />

          {error ? (
            <View style={styles.errorBox}>
              <AppText variant="caption" bold color={colors.dangerText}>
                {error.message}
              </AppText>
            </View>
          ) : helperText ? (
            <AppText variant="caption" color={colors.textSecondary} style={styles.helper}>
              {helperText}
            </AppText>
          ) : null}
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: spacing.md,
  },
  label: {
    marginBottom: spacing.xs,
  },
  input: {
    minHeight: hitTargets.inputHeight,
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    fontSize: 18,
    color: colors.textPrimary,
  },
  inputError: {
    borderColor: colors.dangerBorder,
    backgroundColor: colors.dangerBg,
  },
  helper: {
    marginTop: 4,
  },
  errorBox: {
    marginTop: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: radius.sm,
    backgroundColor: colors.dangerBg,
  },
});