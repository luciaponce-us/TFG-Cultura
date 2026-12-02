import { QrCode } from "@chakra-ui/react";
import { LOAN_QR_URL } from "../routes";

export function LoanQR({
  loanCode,
  size,
}: {
  loanCode: string;
  size?: "sm" | "md" | "lg" | "xl";
}) {
  return (
    <QrCode.Root
      value={LOAN_QR_URL(loanCode)}
      size={size || "xl"}
      bg="background.50"
      color="principal.800"
      borderRadius="md"
      display="flex"
      flexDirection="column"
    >
      <QrCode.Frame>
        <QrCode.Pattern />
      </QrCode.Frame>
    </QrCode.Root>
  );
}
