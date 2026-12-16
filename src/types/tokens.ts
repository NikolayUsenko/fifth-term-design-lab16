export const tokens = {
  "color": {
    "gold": {
      "300": "#e6c35a",
      "400": "#d4af37",
      "500": "#b08d2e",
      "600": "#9a7a22",
      "700": "#7a5f18"
    },
    "black": {
      "700": "#2e2a20",
      "800": "#171717",
      "900": "#0d0d0d"
    },
    "ivory": {
      "50": "#faf7f0",
      "100": "#f1ebdc",
      "300": "#e3d9c0"
    },
    "sand": {
      "300": "#a89f8a",
      "500": "#6b6455"
    },
    "cream": {
      "100": "#f3ead7"
    },
    "ink": {
      "900": "#1a1a1a"
    },
    "green": {
      "500": "#2e7d5b"
    },
    "amber": {
      "500": "#d9822b"
    },
    "red": {
      "500": "#c0392b"
    },
    "white": "#ffffff",
    "primary": "#b08d2e",
    "primary-hover": "#d4af37",
    "primary-active": "#9a7a22",
    "primary-text": "#7a5f18",
    "primary-soft": "#f4eedc",
    "on-primary": "#0d0d0d",
    "focus": "#9a7a22",
    "text": "#1a1a1a",
    "text-muted": "#6b6455",
    "text-inverse": "#faf7f0",
    "bg": "#faf7f0",
    "bg-subtle": "#f1ebdc",
    "surface": "#ffffff",
    "border": "#e3d9c0",
    "border-strong": "#c9bb97",
    "success": "#2e7d5b",
    "success-text": "#1f5c42",
    "success-bg": "#e8f2ed",
    "warning": "#d9822b",
    "warning-text": "#8f4f0a",
    "warning-bg": "#f8eddf",
    "error": "#c0392b",
    "error-text": "#a5281b",
    "error-bg": "#f7e8e6"
  },
  "radius": {
    "sm": "2px",
    "md": "4px",
    "lg": "8px",
    "full": "9999px"
  },
  "shadow": {
    "sm": "0 2px 6px rgba(0,0,0,0.08)",
    "md": "0 6px 16px rgba(0,0,0,0.12)",
    "lg": "0 12px 32px rgba(0,0,0,0.16)"
  },
  "space": {
    "xs": "4px",
    "sm": "8px",
    "md": "16px",
    "lg": "24px",
    "xl": "32px",
    "2xl": "48px"
  },
  "font": {
    "heading": "'Playfair Display', 'Times New Roman', serif",
    "body": "'Lora', Georgia, 'Times New Roman', serif",
    "size": {
      "xs": "12px",
      "sm": "14px",
      "md": "16px",
      "lg": "20px",
      "xl": "28px",
      "2xl": "36px",
      "3xl": "48px"
    },
    "weight": {
      "regular": "400",
      "medium": "500",
      "semibold": "600",
      "bold": "700"
    }
  }
} as const;

export type TokenName = keyof typeof tokens;
