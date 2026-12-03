import { Box, Image } from "@chakra-ui/react";

import type { ItemType } from "../types";
import { getPlaceholder } from "../utils/item.utils";
import { PLACEHOLDER } from "@/modules/core/utils/utils";

export function ItemImagePlaceholder({
  type
}: {
  type?: ItemType;
}) {
  const placeholderUrl = type ? getPlaceholder(type) : PLACEHOLDER.ROLSAGA;

  return (
    <Box
      minH={0}
      aspectRatio="2/3"
      borderRadius="md"
      w="100%"
      alignItems="center"
      justifyContent="center"
      display="flex"
      overflow="hidden"
      textAlign="center"
      color="gray.500"
    >
        <Image
          src={placeholderUrl}
          alt={"Imagen de ítem"}
          w="100%"
          h="100%"
          minH={0}
          objectFit="cover"
          borderRadius="md"
          aspectRatio="2/3"
        />
    </Box>
  );
}
