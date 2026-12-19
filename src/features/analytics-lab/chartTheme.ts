/**
 * Unified Semantic Chart Theme — Deep Glossy Emerald, Warm Ivory & Vintage Gold.
 */

export const CHART_COLORS = {
  primary: '#C5A059', // Vintage Gold — primary series
  primaryDeep: '#9C7935', // Deep antique gold
  secondary: '#FCFBF7', // Warm Ivory — secondary series
  cream: '#FCFBF7', // Warm Ivory
  gold: '#DEC080', // Luminous gold highlight
  cyan: '#7FD6BE', // Soft emerald-mint comparison series
  coral: '#FF8B73', // Coral — warning / outliers / negative trend
  muted: '#DCD5C5', // Muted ivory axis text
  grid: 'rgba(252, 251, 247, 0.11)',
} as const;

export const CHART_PIE_PALETTE = [
  CHART_COLORS.primary,
  CHART_COLORS.cyan,
  CHART_COLORS.gold,
  CHART_COLORS.secondary,
  CHART_COLORS.primaryDeep,
  CHART_COLORS.coral,
] as const;

export const CHART_TOOLTIP_STYLE = {
  backgroundColor: '#032C1E',
  border: '1px solid rgba(197, 160, 89, 0.4)',
  borderRadius: 12,
  fontSize: 12,
  color: '#FCFBF7',
  boxShadow: '0 16px 36px -14px rgba(1, 20, 13, 0.9)',
} as const;
