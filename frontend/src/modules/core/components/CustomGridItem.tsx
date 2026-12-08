import { pulsableAreaStyle } from "@/styles/styles";
import { GridItem, Heading, VStack } from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";

interface CustomGridItemProps {
  gridItem: {
    icon: React.ReactNode;
    label: string;
  } & (
    | { path: string; onClick?: never }
    | { onClick: () => void; path?: never }
  );
  index: number;
  itemCount: number;
}

export function CustomGridItem({
  gridItem,
  index,
  itemCount,
}: CustomGridItemProps) {
  const navigate = useNavigate();

  async function navigateTo(path: string) {
    await navigate(path);
    window.scrollTo({ top: 0, left: 0 });
  }

  function getGridColumn(index: number, itemCount: number, columns: number) {
    const remainder = itemCount % columns;
    const lastRowStart = itemCount - remainder;

    if (remainder === 0 || index < lastRowStart) {
      return "span 2";
    }

    const firstColumn = columns - remainder + 1;
    return `${firstColumn + (index - lastRowStart) * 2} / span 2`;
  }

  return (
    <GridItem
      key={gridItem.label}
      minW={0}
      maxW="300px"
      w="100%"
      gridColumn={{
        base: getGridColumn(index, itemCount, 2),
        md: getGridColumn(index, itemCount, 3),
        xl: getGridColumn(index, itemCount, 4),
      }}
      color="principal.500"
      {...pulsableAreaStyle}
      _hover={{
        ...pulsableAreaStyle._hover,
        "&:not(:active)": {
          ...pulsableAreaStyle._hover["&:not(:active)"],
          color: "principal.600",
        },
      }}
      _active={{
        ...pulsableAreaStyle._active,
        color: "principal.700",
      }}
      onClick={() => {
        if (gridItem.path) {
          void navigateTo(gridItem.path);
        } else if (gridItem.onClick) {
          gridItem.onClick();
        }
      }}
      cursor="pointer"
    >
      <VStack align="center" justify="center" h="100%">
        {gridItem.icon}
        <Heading
          as="h2"
          size="md"
          color="inherit"
          textAlign="center"
          wordBreak="break-word"
        >
          {gridItem.label}
        </Heading>
      </VStack>
    </GridItem>
  );
}
