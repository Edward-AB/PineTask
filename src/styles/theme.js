/** @module theme - Complete design token system for PineTask */

const SHARED = {
  radius: { sm: '8px', md: '14px', lg: '14px', xl: '20px', full: '9999px' },
  spacing: { xs: '4px', sm: '8px', md: '16px', lg: '24px', xl: '32px', xxl: '48px' },
  font: {
    label: '10px',
    bodySmall: '12px',
    body: '13px',
    heading: '16px',
    headingLg: '20px',
    headingXl: '28px',
    hero: '48px',
  },
  transition: '150ms ease',
  // Fixed colours that are the same in both themes (v1 values)
  onAccent: '#FFFFFF',
  check: '#2D9B6F',
  urgent: '#C07010',
  dotPartial: '#97C459',
  dotDeadline: '#E24B4A',
  celebration: ['#639922', '#97C459', '#EAF3DE', '#F5C87A', '#5DCAA5', '#FDEBD0'],
  shadow: {
    sm: '0 1px 3px rgba(0,0,0,0.08)',
    md: '0 4px 12px rgba(0,0,0,0.1)',
    lg: '0 8px 24px rgba(0,0,0,0.12)',
    xl: '0 16px 48px rgba(0,0,0,0.18)',
  },
};

export const forest = {
  ...SHARED,
  name: 'forest',
  // Backgrounds
  bg: '#FFFFFF',
  bgSecondary: '#F7F5F1',
  bgTertiary: '#F5F3EE',
  // Header
  headerBg: '#DADCD0',
  headerBorder: '#C4C6BA',
  headerText: '#2C2C2A',
  // Surfaces
  surface: '#FFFFFF',
  surfaceAlt: '#FAFAF8',
  // Borders
  border: '#D3CFC0',
  borderLight: '#E8E5DE',
  borderFocus: '#97C459',
  // Text
  textPrimary: '#2C2C2A',
  textSecondary: '#5F5E5A',
  textTertiary: '#B4B2A9',
  // Accent
  accent: '#3B6D11',
  accentBg: '#EAF3DE',
  accentText: '#27500A',
  accentBorder: '#97C459',
  accentBtn: '#27500A',
  accentBtnText: '#EAF3DE',
  // Calendar
  calBg: '#FAFAF8',
  hourRule: '#E8E5DE',
  dashLine: '#EAE7E0',
  workingHoursBg: 'rgba(234,243,222,0.3)',
  nowLine: '#E24B4A',
  rBar: '#97C459',
  // Selection
  selectedDay: '#EAF3DE',
  selectedDayBorder: '#639922',
  selectedDayText: '#27500A',
  todayDayBg: '#F5F3EE',
  dayCellBg: 'rgba(255,255,255,0.6)',
  // Segmented toggle (week / month): v1 values
  toggleActiveBg: '#639922',
  toggleActiveText: '#FFFFFF',
  // Unticked checkbox fill
  checkBg: '#FFFFFF',
  // Priority
  priority: {
    none: { bg: '#F1EFE8', border: '#C8C4B8', text: '#6A6860', dot: '#A8A49C' },
    high: { bg: '#EAF3DE', border: '#97C459', text: '#27500A', dot: '#639922' },
    medium: { bg: '#EAF2FC', border: '#88B8E8', text: '#1A4A7A', dot: '#A8C8F0' },
    low: { bg: '#F0EDF9', border: '#9A90D4', text: '#3A2E70', dot: '#C5B8F0' },
  },
  // Deadline colours (6 presets)
  deadline: [
    { bg: '#FAEEDA', border: '#EF9F27', text: '#633806', dot: '#BA7517' },
    { bg: '#FBEAF0', border: '#ED93B1', text: '#72243E', dot: '#D4537E' },
    { bg: '#E1F5EE', border: '#5DCAA5', text: '#085041', dot: '#1D9E75' },
    { bg: '#FCEBEB', border: '#F09595', text: '#791F1F', dot: '#E24B4A' },
    { bg: '#F1EFE8', border: '#B4B2A9', text: '#2C2C2A', dot: '#888780' },
    { bg: '#EAF3DE', border: '#97C459', text: '#27500A', dot: '#639922' },
  ],
  // Task colours
  taskColor: [
    { id: 'white', bg: '#F5F3EE', border: '#C8C4B8', text: '#2C2C2A', dot: '#A8A49C' },
    { id: 'brown', bg: '#EDD5C0', border: '#8B4513', text: '#3A1200', dot: '#7A3010' },
    { id: 'orange', bg: '#FDEBD0', border: '#C8721A', text: '#5C2E00', dot: '#C8721A' },
    { id: 'green', bg: '#D4EDD9', border: '#3A7D44', text: '#0F3318', dot: '#3A7D44' },
    { id: 'purple', bg: '#D8D0F5', border: '#5A3FAF', text: '#1E0E55', dot: '#3B1F8E' },
    { id: 'black', bg: '#B8B8B8', border: '#111111', text: '#000000', dot: '#000000' },
  ],
  // Charts
  chartDone: '#2D9B6F',
  chartHigh: '#639922',
  chartMedium: '#A8C8F0',
  chartLow: '#C5B8F0',
  chartNone: '#C8C4B8',
  // Misc
  danger: '#E24B4A',
  dangerBg: '#FCEBEB',
  success: '#2D9B6F',
  successBg: '#E1F5EE',
  warning: '#EF9F27',
  warningBg: '#FAEEDA',
  skeletonFrom: '#F7F5F1',
  skeletonTo: '#EAE7E0',
};

// Dark theme: a warm, forest-tinted charcoal rather than near-black, with mid-tone
// task, deadline and priority colours that keep the same hues as the light theme.
export const dark = {
  ...SHARED,
  name: 'dark',
  bg: '#1B1F1D',
  bgSecondary: '#232826',
  bgTertiary: '#2A302D',
  headerBg: '#222B26',
  headerBorder: '#323D37',
  headerText: '#E6E2D6',
  surface: '#232826',
  surfaceAlt: '#1F2422',
  border: '#3A423D',
  borderLight: '#313834',
  borderFocus: '#8DBF5A',
  textPrimary: '#E6E4DC',
  textSecondary: '#A6A89E',
  textTertiary: '#6F746C',
  accent: '#9CCB6B',
  accentBg: '#2A3A22',
  accentText: '#B5DB8A',
  accentBorder: '#5E8A3A',
  accentBtn: '#4F7A2A',
  accentBtnText: '#F0F7E6',
  calBg: '#1F2422',
  hourRule: '#313834',
  dashLine: '#2A302D',
  workingHoursBg: 'rgba(156,203,107,0.06)',
  nowLine: '#F07A72',
  rBar: '#8DBF5A',
  selectedDay: '#2A3A22',
  selectedDayBorder: '#8DBF5A',
  selectedDayText: '#B5DB8A',
  todayDayBg: '#272D2A',
  dayCellBg: 'rgba(255,255,255,0.04)', // v1 used the light value here, leaving white cells
  toggleActiveBg: '#4F7A2A',
  toggleActiveText: '#F0F7E6',
  checkBg: '#3A403C',
  priority: {
    none: { bg: '#2C302D', border: '#565C55', text: '#B0B2A8', dot: '#80857C' },
    high: { bg: '#2A3A22', border: '#6E9C45', text: '#B5DB8A', dot: '#8DBF5A' },
    medium: { bg: '#22303F', border: '#5E8DBF', text: '#B3D1F2', dot: '#8AB6E8' },
    low: { bg: '#2C2942', border: '#8279C2', text: '#CFC6F5', dot: '#A99DE8' },
  },
  deadline: [
    { bg: '#3A2E18', border: '#C08A2E', text: '#F2CE8E', dot: '#D9A441' },
    { bg: '#3A2230', border: '#B8648A', text: '#F0B0CB', dot: '#D97AA2' },
    { bg: '#1C3530', border: '#4FA98A', text: '#9EE0C8', dot: '#5DCAA5' },
    { bg: '#3A2222', border: '#B85C5C', text: '#F0AAAA', dot: '#E07070' },
    { bg: '#2C302D', border: '#6B7068', text: '#C4C6BC', dot: '#8E938A' },
    { bg: '#2A3A22', border: '#6E9C45', text: '#B5DB8A', dot: '#8DBF5A' },
  ],
  taskColor: [
    { id: 'white', bg: '#343632', border: '#7C7E74', text: '#E0DED4', dot: '#A4A69C' },
    { id: 'brown', bg: '#3D2C20', border: '#B07848', text: '#EBC4A2', dot: '#C89060' },
    { id: 'orange', bg: '#40311A', border: '#D08F3C', text: '#F5D29A', dot: '#E0A04A' },
    { id: 'green', bg: '#22382A', border: '#5FA86C', text: '#B4E0BC', dot: '#6FBF7E' },
    { id: 'purple', bg: '#2E2948', border: '#8E7CD8', text: '#D2C8F8', dot: '#A592EC' },
    { id: 'black', bg: '#161817', border: '#5A5E5A', text: '#C8CAC4', dot: '#8A8E88' },
  ],
  chartDone: '#4FB58A',
  chartHigh: '#8DBF5A',
  chartMedium: '#8AB6E8',
  chartLow: '#A99DE8',
  chartNone: '#565C55',
  danger: '#F07A72',
  dangerBg: '#3A2222',
  success: '#6FCFA8',
  successBg: '#1C3530',
  warning: '#F2CE8E',
  warningBg: '#3A2E18',
  skeletonFrom: '#232826',
  skeletonTo: '#2A302D',
};

export const themes = { forest, dark };
