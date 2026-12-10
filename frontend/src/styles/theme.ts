import { createSystem, defaultConfig } from "@chakra-ui/react";

export const COLORS = {
  PRINCIPAL: "#4B759D",
  SECUNDARIO: "#DEAC0F",
  ROJO: "#9D4B4B",
  VERDE: "#4B9D79",
  BACKGROUND: "#F9FAFB",
  TEXT_HEADER: "#223151",
  TEXT_BODY: "#1E1E1E",
  TEXT_SECONDARY: "#757575",
};

export const system = createSystem(defaultConfig, {
  theme: {
    tokens: {
      colors: {
        principal: {
          50: { value: "#EAF1F7" },
          100: { value: "#D3E1EE" },
          200: { value: "#A9C3DB" },
          300: { value: "#7EA4C6" },
          400: { value: "#5C8AB0" },
          500: { value: "#4B759D" }, // base
          600: { value: "#3E6086" }, // hover
          700: { value: "#2F496A" },
          800: { value: "#223151" }, // dark
          900: { value: "#141C2D" },
        },

        transparente: {
          10: { value: "rgba(75, 117, 157, 0.1)" },
          20: { value: "rgba(75, 117, 157, 0.2)" },
          50: { value: "rgba(75, 117, 157, 0.5)" },
          80: { value: "rgba(75, 117, 157, 0.8)" },
        },

        secundario: {
          500: { value: COLORS.SECUNDARIO },
        },

        rojo: {
          500: { value: COLORS.ROJO },
          600: { value: "#7E3E3E" },
        },

        verde: {
          500: { value: COLORS.VERDE },
          600: { value: "#3E7E62" },
        },

        background: {
          50: { value: COLORS.BACKGROUND },
          100: { value: "#F3F4F6" },
          200: { value: "#E5E7EB" },
        },

        border: {
          light: { value: "#E5E7EB" },
          default: { value: "#D1D5DB" },
        },
        text: {
          header: { value: COLORS.TEXT_HEADER },
          body: { value: COLORS.TEXT_BODY },
          secondary: { value: COLORS.TEXT_SECONDARY },
          button: { value: "#F5F5F5" },
        },
      },

      fonts: {
        heading: { value: "'Lilita One', cursive" },
        body: { value: "'Open Sans', sans-serif" },
      },

      fontSizes: {
        xs: { value: "12px" },
        sm: { value: "15px" },
        md: { value: "20px" },
        lg: { value: "25px" },
        xl: { value: "32px" },
      },

      shadows: {
        soft: { value: "0 2px 8px rgba(0,0,0,0.06)" },
        card: { value: "0 4px 12px rgba(0,0,0,0.08)" },
      },
    },
  },
  globalCss: {
    body: {
      bgImage: "url('/background.png')",
      bgSize: "cover",
      position: "center",
      bgRepeat: "no-repeat",
    },
    h1: {
      color: COLORS.TEXT_HEADER,
    },
    h2: {
      color: COLORS.TEXT_HEADER,
    },
    secondary: {
      fontFamily: "body",
      fontSize: "xs",
      color: COLORS.TEXT_SECONDARY,
    },
  },
});
