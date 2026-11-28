/**
 * Git Panther design tokens — the single source of truth for every visual value.
 * See `.claude/skills/design-system/SKILL.md` for usage rules.
 */

export type ThemeName = 'dark' | 'light';

type Themed = Readonly<Record<ThemeName, string>>;

/** Semantic colours and other theme-dependent values, emitted as `--gp-<name>`. */
export const themedTokens = {
  // Night Graph: graphite chrome stays quiet so the commit graph carries the colour.
  'bg-canvas': { dark: '#0B0C0E', light: '#F6F6F7' },
  'bg-surface': { dark: '#121317', light: '#FFFFFF' },
  'bg-raised': { dark: '#1A1C21', light: '#EEEFF1' },
  'bg-overlay': { dark: '#202228', light: '#FFFFFF' },
  /** The highlighted item inside menus and the palette, a step above the overlay. */
  'bg-hover': { dark: '#26282E', light: '#E8E9EC' },
  'border-subtle': { dark: '#22252B', light: '#E3E4E8' },
  'border-strong': { dark: '#33363E', light: '#C9CBD1' },

  'text-primary': { dark: '#E8E9EC', light: '#15161A' },
  'text-secondary': { dark: '#A5A9B1', light: '#4A4D55' },
  'text-muted': { dark: '#8D919A', light: '#5F626A' },

  accent: { dark: '#7350EE', light: '#5B36E0' },
  'accent-hover': { dark: '#6943E6', light: '#4C29C8' },
  'accent-subtle': { dark: '#1F1A36', light: '#ECE7FF' },
  'accent-text': { dark: '#B4A2FF', light: '#4C29C8' },
  'on-accent': { dark: '#FFFFFF', light: '#FFFFFF' },
  'focus-ring': { dark: '#9474FF', light: '#5B36E0' },
  /** The panther's eye: marks HEAD, the commit you are on, and nothing else. */
  head: { dark: '#E8B04B', light: '#A86F00' },

  success: { dark: '#3CC48A', light: '#1F8A5A' },
  danger: { dark: '#F2606F', light: '#C9303F' },
  warning: { dark: '#F0B23E', light: '#9A6508' },
  info: { dark: '#4FAEF5', light: '#1C6FB3' },

  'diff-added-bg': { dark: '#3CC48A1F', light: '#1F9A631A' },
  'diff-added-fg': { dark: '#7EE2B0', light: '#146C45' },
  'diff-added-word': { dark: '#3CC48A4D', light: '#1F9A6340' },
  'diff-removed-bg': { dark: '#F2606F1F', light: '#D23A4B1A' },
  'diff-removed-fg': { dark: '#FF9AA4', light: '#A3212F' },
  'diff-removed-word': { dark: '#F2606F4D', light: '#D23A4B40' },

  // Lane 0 is the main line in iris; the rest are tuned for 3:1 on the canvas in both themes.
  'lane-0': { dark: '#9474FF', light: '#5B36E0' },
  'lane-1': { dark: '#2FD0C0', light: '#0B7F75' },
  'lane-2': { dark: '#FF7A9A', light: '#C4234F' },
  'lane-3': { dark: '#7FC4FF', light: '#1D6FB8' },
  'lane-4': { dark: '#9BD36A', light: '#3F7F14' },
  'lane-5': { dark: '#FF9B5C', light: '#B4520F' },
  'lane-6': { dark: '#5E9CFF', light: '#2A55C9' },
  'lane-7': { dark: '#D88BFF', light: '#9A2FC4' },

  scrim: { dark: 'rgb(0 0 0 / 0.6)', light: 'rgb(21 22 26 / 0.35)' },

  'shadow-overlay': {
    dark: '0 12px 32px rgb(0 0 0 / 0.55), 0 0 0 1px #22252B',
    light: '0 12px 32px rgb(21 22 26 / 0.14), 0 0 0 1px #E3E4E8',
  },
} as const satisfies Record<string, Themed>;

/** Theme-independent tokens: typography, spacing, shape and motion. */
export const scaleTokens = {
  'font-ui': "'Inter Variable', 'Segoe UI Variable', system-ui, sans-serif",
  /** Headings and the product name only; the interface stays in the denser UI face. */
  'font-display': "'Bricolage Grotesque Variable', 'Inter Variable', system-ui, sans-serif",
  'font-mono': "'JetBrains Mono Variable', ui-monospace, Consolas, monospace",
  'text-xs': '11px',
  'text-sm': '12px',
  'text-md': '13px',
  'text-lg': '15px',
  'text-xl': '18px',
  'text-display': '24px',
  'leading-ui': '1.45',
  'leading-code': '1.5',
  'weight-regular': '400',
  'weight-medium': '500',
  'weight-semibold': '600',

  'space-1': '4px',
  'space-2': '8px',
  'space-3': '12px',
  'space-4': '16px',
  'space-5': '24px',
  'space-6': '32px',
  'space-7': '48px',
  'row-height': '28px',
  'commit-row-height': '28px',
  'control-height-sm': '26px',
  'control-height-md': '32px',
  'menu-min-width': '160px',
  'content-max-width': '560px',
  'settings-width': '760px',
  'settings-label-width': '240px',
  'tab-max-width': '200px',
  'dialog-width': '480px',
  'details-width': '340px',
  'sidebar-width': '248px',
  'col-author': '120px',
  'col-date': '116px',
  'col-sha': '64px',
  'badge-max-width': '180px',
  'badge-height': '20px',
  'refs-col-width': '170px',
  'titlebar-height': '40px',
  'header-height': '48px',
  'head-dot': '7px',
  'statusbar-height': '24px',

  'radius-sm': '4px',
  'radius-md': '6px',
  'radius-lg': '10px',

  'duration-fast': '100ms',
  'duration-base': '150ms',
  'ease-out': 'cubic-bezier(0.2, 0.8, 0.2, 1)',

  // Stacking order, lowest first; a backdrop sits on its layer and the content one above it.
  'z-raised': '2',
  'z-menu': '10',
  'z-dialog': '20',
  'z-palette': '30',
  'z-popover': '50',
} as const satisfies Record<string, string>;

export type ThemedTokenName = keyof typeof themedTokens;
export type ScaleTokenName = keyof typeof scaleTokens;

/** Number of graph lane colours; lanes are coloured `lane % LANE_COLOR_COUNT`. */
export const LANE_COLOR_COUNT = 8;

export type LaneTokenName = Extract<ThemedTokenName, `lane-${number}`>;

/** The colour token for a graph lane; lanes beyond the palette wrap around. */
export function laneToken(lane: number): LaneTokenName {
  // Safe: the modulo keeps the index within lane-0 … lane-(LANE_COLOR_COUNT - 1).
  return `lane-${lane % LANE_COLOR_COUNT}` as LaneTokenName;
}
