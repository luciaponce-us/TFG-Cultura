import { Flex, Text } from "@chakra-ui/react";
import type { LoanStatus } from "../types";
import { isLightColor } from "@/modules/core/utils/utils";
import { parseLoanStatusTag } from "../utils/parsers";

export function LoanStatusTag({ loanStatus }: { loanStatus: LoanStatus }) {
  const { label, color } = parseLoanStatusTag(loanStatus);
  const isLight = isLightColor(color);

  return (
    <Flex
      bg={color}
      border={isLight ? "1px solid #1E1E1E" : "none"}
      borderRadius="md"
      px={2}
      py={1}
      align="center"
      justify="center"
    >
      <Text
        color={isLight ? "#1E1E1E" : "white"}
        fontSize="12px"
        fontWeight="bold"
      >
        {label}
      </Text>
    </Flex>
  );
}
