// Containers

import type { FlexProps, GridProps } from "@chakra-ui/react";
import type { CSSProperties } from "react";

export const mainContainerStyles: FlexProps = {
  bg: "background.50",
  borderRadius: "xl",
  boxShadow: "lg",
  p: 6,
  align: "stretch",
  justify: "flex-start",
  w: "100%",
  minW: { base: "100%", md: "800px" },
  h: "fit-content",
  gap: 6,
  direction: "column",
};

export const gridIconStyle: CSSProperties = {
  minWidth: "60px",
  minHeight: "60px",
  width: "80%",
  height: "80%",
  padding: "10px",
  strokeWidth: "1.5",
};

export const gridStyles: GridProps = {
  templateColumns: {
    base: "repeat(4, minmax(0, 1fr))",
    md: "repeat(6, minmax(0, 1fr))",
    xl: "repeat(8, minmax(0, 1fr))",
  },
  gap: 4,
  justifyItems: "center",
};

export const pulsableAreaStyle = {
  _hover: {
    "&:not(:active)": {
      transform: "scale(1.05)",
      shadow: "md",
      backgroundColor: "background.100",
    },
  },
  _active: {
    transform: "scale(0.95)",
    shadow: "sm",
    backgroundColor: "background.200",
  },
  transition: "all 0.2s",
  borderRadius: "lg",
  borderWidth: "1px",
  borderColor: "gray.200",
  p: 4,
};
