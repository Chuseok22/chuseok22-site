import { type CSSVariablesResolver, createTheme } from "@mantine/core";

// 관리자 화면의 모양은 여기서만 정한다. 값은 모두 공개 사이트와 같은 디자인 토큰이다
export const adminTheme = createTheme({
  fontFamily: "var(--font-family-base)",
  fontFamilyMonospace: "var(--font-family-mono)",
  black: "var(--color-ink)",
  white: "var(--color-paper)",
  primaryColor: "gray",
  primaryShade: 8,
  colors: {
    // 밝은 쪽부터 바탕, 선, 글자, 채운 버튼 순서다. 마지막은 채운 버튼에 마우스를 올린 색이다
    gray: [
      "var(--color-surface-raised)",
      "var(--color-surface-muted)",
      "var(--color-border-muted)",
      "var(--color-line)",
      "var(--color-control-line)",
      "var(--color-text-muted)",
      "var(--color-text-muted)",
      "var(--color-ink-soft)",
      "var(--color-ink)",
      "var(--color-text-secondary)",
    ],
  },
  defaultRadius: "sm",
  radius: {
    xs: "var(--radius-xs)",
    sm: "var(--radius-sm)",
    md: "var(--radius-chip)",
    lg: "var(--radius-chip)",
    xl: "var(--radius-full)",
  },
  spacing: {
    xs: "var(--space-2)",
    sm: "var(--space-3)",
    md: "var(--space-4)",
    lg: "var(--space-6)",
    xl: "var(--space-8)",
  },
  fontSizes: {
    xs: "var(--font-size-xs)",
    sm: "var(--font-size-sm)",
    md: "var(--font-size-body-sm)",
    lg: "var(--font-size-lg)",
    xl: "var(--font-size-xl)",
  },
  lineHeights: {
    xs: "var(--line-height-nav)",
    sm: "var(--line-height-normal)",
    md: "var(--line-height-normal)",
    lg: "var(--line-height-normal)",
    xl: "var(--line-height-tight)",
  },
  shadows: { sm: "var(--shadow-md)", md: "var(--shadow-md)", lg: "var(--shadow-md)", xl: "var(--shadow-md)" },
  headings: {
    fontWeight: "var(--font-weight-bold)",
    sizes: {
      h1: { fontSize: "var(--font-size-2xl)", lineHeight: "var(--line-height-heading)" },
      h2: { fontSize: "var(--font-size-md)", lineHeight: "var(--line-height-normal)" },
      h3: { fontSize: "var(--font-size-body-sm)", lineHeight: "var(--line-height-normal)" },
    },
  },
  respectReducedMotion: true,
  components: {
    Button: { defaultProps: { size: "md" } },
    ActionIcon: { defaultProps: { size: "xl", variant: "subtle" } },
    TextInput: { defaultProps: { size: "md" } },
    PasswordInput: { defaultProps: { size: "md" } },
    Textarea: { defaultProps: { size: "md" } },
    InputWrapper: { defaultProps: { styles: { label: { marginBottom: "var(--space-1-5)" } } } },
    Modal: { defaultProps: { styles: { title: { fontWeight: "var(--font-weight-semibold)" } } } },
    Paper: { defaultProps: { radius: "md" } },
  },
});

export const adminCssVariables: CSSVariablesResolver = () => ({
  variables: {},
  light: {
    "--mantine-color-dimmed": "var(--color-text-muted)",
    "--mantine-color-placeholder": "var(--color-text-muted)",
    "--mantine-color-error": "var(--color-ink)",
  },
  dark: {},
});
