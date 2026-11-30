import { CustomButton, CustomDialog } from "@/modules/core/components";
import type { LoanResponse } from "../types";
import { Box, Text, VStack, QrCode, Spinner } from "@chakra-ui/react";
import { LOAN_QR_URL } from "../routes";

interface CreatedLoanDialogProps {
  loan: LoanResponse | undefined;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

export function CreatedLoanDialog({
  loan,
  isOpen,
  setIsOpen,
}: CreatedLoanDialogProps) {
  return (
    <CustomDialog
      isOpen={isOpen}
      setIsOpen={setIsOpen}
      title="Préstamo solicitado"
    >
      {loan && (
        <>
          <VStack>
            <Text>
              Tu préstamo ha sido solicitado con éxito. El código de tu préstamo
              es:
            </Text>
            <Box
              bg="gray.100"
              p={4}
              borderRadius="md"
              w="100%"
              textAlign="center"
            >
              <Text fontSize="xl" fontWeight="bold">
                {loan.code}
              </Text>
            </Box>
          </VStack>
          <QRCode loanCode={loan.code} />
        </>
      )}

      {!loan && (
        <VStack>
          <Spinner size="xl" color="principal.500" />
          <Text>Tu préstamo está siendo procesado.</Text>
        </VStack>
      )}
    </CustomDialog>
  );
}

interface QRCodeProps {
  loanCode: string;
}

const QRCode = ({ loanCode }: QRCodeProps) => {
  return (
    <QrCode.Root value={LOAN_QR_URL(loanCode)} size="lg">
      <QrCode.Frame>
        <QrCode.Pattern />
      </QrCode.Frame>
      <QrCode.DownloadTrigger
        fileName="qrcode.png"
        mimeType="image/png"
        asChild
      >
        <CustomButton>Descargar QR</CustomButton>
      </QrCode.DownloadTrigger>
    </QrCode.Root>
  );
};
