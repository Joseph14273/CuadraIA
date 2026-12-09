export const colors = {
  // Base cálida y editorial (café espresso + crema + gris plomo)
  background: '#F3E7D6',
  surface: '#FBF7F0',
  surfaceElevated: '#EFE2CF',
  surfacePlomo: '#E5E3DF',

  // Tipografía y bordes
  textPrimary: '#2B1B14',
  textSecondary: '#383A3E',
  textMuted: '#6E7075',
  border: '#C9B19C',
  borderPlomo: '#9A9CA0',
  divider: '#DFD2C1',

  // Acciones principales
  espressoDark: '#2B1B14',
  espresso: '#5A3B2E',
  canela: '#8B6A55',
  plomo: '#383A3E',
  onDark: '#F3E7D6',

  // Estados suaves y legibles (alto contraste)
  successBg: '#DCECE2',
  successBorder: '#7BA389',
  successText: '#23422E',

  warningBg: '#F9E8C8',
  warningBorder: '#D49B4B',
  warningText: '#5E3A08',

  dangerBg: '#F5D8D5',
  dangerBorder: '#C96A62',
  dangerText: '#6E1E18',
} as const;

export type AppColors = typeof colors;