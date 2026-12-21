/**
 * Design System Color Tokens
 *
 * Centralizes AstraPlay palette & Liquid Glass surface tokens, plus the official Flexoki palette
 * applied across internal portals (Backoffice & Manager) in Light and Dark mode.
 */
export const FlexokiPalette = {
    base: {
        paper: '#FFFCF0',
        50: '#F2F0E5',
        100: '#E6E4D9',
        150: '#DAD8CE',
        200: '#CECDC3',
        300: '#B7B5AC',
        400: '#9F9D96',
        500: '#878580',
        600: '#6F6E69',
        700: '#575653',
        800: '#403E3C',
        850: '#343331',
        900: '#282726',
        950: '#1C1B1A',
        black: '#100F0F',
    },
    red: {
        50: '#FFE1D5',
        100: '#FFCABB',
        200: '#F89A8A',
        300: '#E8705F',
        400: '#D14D41',
        500: '#C03E35',
        600: '#AF3029',
        700: '#942822',
        800: '#6C201C',
        900: '#3E1715',
    },
    orange: {
        50: '#FFE7CE',
        100: '#FED3AF',
        200: '#F9AE77',
        300: '#EC8B49',
        400: '#DA702C',
        500: '#CB6120',
        600: '#BC5215',
        700: '#9D4310',
        800: '#71320D',
        900: '#40200D',
    },
    green: {
        50: '#EDEECF',
        100: '#DDE2B2',
        200: '#BEC97E',
        300: '#A0AF54',
        400: '#879A39',
        500: '#768D21',
        600: '#66800B',
        700: '#536907',
        800: '#3D4C07',
        900: '#252D09',
    },
    blue: {
        50: '#E1ECEB',
        100: '#C6DDE8',
        200: '#92BFDB',
        300: '#66A0C8',
        400: '#4385BE',
        500: '#3171B2',
        600: '#205EA6',
        700: '#1A4F8C',
        800: '#163B66',
        900: '#12253B',
    },
    modes: {
        light: {
            bg: '#FFFCF0',
            bg2: '#F2F0E5',
            ui: '#E6E4D9',
            ui2: '#DAD8CE',
            ui3: '#CECDC3',
            tx: '#100F0F',
            tx2: '#6F6E69',
            tx3: '#B7B5AC',
        },
        dark: {
            bg: '#100F0F',
            bg2: '#1C1B1A',
            ui: '#282726',
            ui2: '#343331',
            ui3: '#403E3C',
            tx: '#CECDC3',
            tx2: '#878580',
            tx3: '#575653',
        },
    },
} as const;

export const ColorTokens = {
    /**
     * Semantic Color Roles (Backoffice & Manager — Flexoki Light/Dark)
     * 1. primary: warm ink text/controls (#100F0F / #CECDC3)
     * 2. secondary: warm paper/graphite surfaces & muted text (#6F6E69 / #878580)
     * 3. accent: Flexoki Orange (#BC5215 / #DA702C) for primary CTA, focus tags & highlights
     * 4. danger: Flexoki Red (#AF3029 / #D14D41) for errors & destructive confirmations
     * 5. success: Flexoki Green (#66800B / #879A39) for passing validations & positive metrics
     * 6. info: Flexoki Blue (#205EA6 / #4385BE) for links & informational callouts
     */
    semanticRoles: {
        primary: { light: '#100F0F', dark: '#CECDC3' },
        secondary: { light: '#6F6E69', dark: '#878580' },
        accent: { light: '#BC5215', dark: '#DA702C' },
        danger: { light: '#AF3029', dark: '#D14D41' },
        success: { light: '#66800B', dark: '#879A39' },
        info: { light: '#205EA6', dark: '#4385BE' },
    },
    brand: FlexokiPalette.orange,
    liquidGlass: {
        light: {
            bgBase: 'rgba(242, 240, 229, 0.90)',
            bgElevated: 'rgba(255, 252, 240, 0.96)',
            bgModal: 'rgba(255, 252, 240, 0.99)',
            bgSubtle: 'rgba(230, 228, 217, 0.72)',
            border: '#DAD8CE',
            borderSpecular: '#FFFCF0',
        },
        dark: {
            surface: '#100F0F',
            sidebar: '#100F0F',
            bgBase: 'rgba(16, 15, 15, 0.90)',
            bgElevated: 'rgba(28, 27, 26, 0.94)',
            bgModal: 'rgba(28, 27, 26, 0.98)',
            bgSubtle: 'rgba(40, 39, 38, 0.72)',
            border: '#282726',
            borderSpecular: '#343331',
        },
    },
    base: {
        surface: '#FFFCF0',
        surfaceDark: '#100F0F',
        card: '#FFFCF0',
        cardDark: '#1C1B1A',
        border: '#DAD8CE',
    },
    slate: {
        50: FlexokiPalette.base[50],
        100: FlexokiPalette.base[100],
        200: FlexokiPalette.base[200],
        300: FlexokiPalette.base[300],
        400: FlexokiPalette.base[400],
        500: FlexokiPalette.base[500],
        600: FlexokiPalette.base[600],
        700: FlexokiPalette.base[700],
        800: FlexokiPalette.base[850],
        900: FlexokiPalette.base[950],
        950: FlexokiPalette.base.black,
    },
    emerald: FlexokiPalette.green,
    amber: FlexokiPalette.orange,
    rose: FlexokiPalette.red,
    violet: {
        50: '#f5f3ff',
        100: '#ede9fe',
        500: '#8b5cf6',
        600: '#7c3aed',
        700: '#6d28d9',
    },
} as const;
