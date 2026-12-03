import {
  CustomButton,
  CustomDialog,
  TextSecondary,
} from "@/modules/core/components";
import type { LoanResponse } from "../types";
import { Box, Text, VStack, Spinner, Heading, HStack } from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";
import { LoanQR } from "./LoanQR";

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
      customFooter={<Footer setIsOpen={setIsOpen} loanCode={loan?.code} />}
    >
      {loan && (
        <>
          <VStack gap={4}>
            <Text>Tu préstamo ha sido solicitado con éxito.</Text>
            <Text>El código de tu préstamo es:</Text>
            <Box
              bg="principal.100"
              p={4}
              borderRadius="md"
              w="100%"
              textAlign="center"
            >
              <Heading>{loan.code}</Heading>
            </Box>
          </VStack>
          <Box
            mt={4}
            mb={2}
            display="flex"
            justifyContent="center"
            alignItems="center"
          >
            <LoanQR loanCode={loan.code} />
          </Box>
          <TextSecondary textAlign="center">
            Muéstrale el código QR a un colaborador o encargado de cultura para
            que puedan aceptar tu préstamo.
          </TextSecondary>
        </>
      )}

      {!loan && (
        <VStack>
          <Spinner size="xl" color="principal.500" />
          <Text>Tu préstamo está siendo procesado...</Text>
        </VStack>
      )}
    </CustomDialog>
  );
}

const Footer = ({
  setIsOpen,
  loanCode,
}: {
  setIsOpen: (isOpen: boolean) => void;
  loanCode: string | undefined;
}) => {
  const navigate = useNavigate();
  return (
    <HStack>
        <CustomButton
          onClick={() => {
            setIsOpen(false);
            void navigate(`/prestamos/${loanCode}`);
          }}
          disabled={!loanCode}
        >
        Ver detalles
      </CustomButton>
      <CustomButton
        onClick={() => {
          setIsOpen(false);
        }}
      >
        Cerrar
      </CustomButton>
    </HStack>
  );
};
