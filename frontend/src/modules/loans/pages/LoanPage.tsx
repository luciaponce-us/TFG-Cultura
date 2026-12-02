import { useNavigate, useParams } from "react-router-dom";
import { useLoanByCode } from "../hooks/useLoanByCode";
import { useItem } from "@/modules/catalog/hooks/useItem";
import { Flex, Heading, HStack, VStack, Text, Table } from "@chakra-ui/react";
import { LoanQR } from "../components/LoanQR";
import { ItemImage } from "@/modules/catalog/components/ItemImage";
import type { Item } from "@/modules/catalog/types";
import { toItemType, type LoanResponse } from "../types";
import { ItemDescription } from "@/modules/catalog/components";
import { CustomButton } from "@/modules/core/components";
import { parseDate } from "@/modules/core/utils/utils";

export function LoanPage() {
  const { loanCode } = useParams<{ loanCode: string }>();
  const { data: loan, isLoading, isError } = useLoanByCode(loanCode);
  const { data: item, isLoading: isItemLoading } = useItem(
    loan?.itemId,
    loan?.itemType,
  );
  const navigate = useNavigate();

  if (isLoading || isItemLoading) {
    return <div>Loading...</div>;
  }

  if (isError || !loan) {
    return <div>Error loading loan details.</div>;
  }

  return (
    <Flex
      bg="background.50"
      borderRadius="xl"
      boxShadow="lg"
      p={6}
      align="stretch"
      justify="flex-start"
      w="100%"
      minW={{ base: "100%", md: "800px" }}
      h="fit-content"
      gap={6}
      direction="column"
      maxW="520px"
    >
      <HStack justify="space-between" align="flex-start" w="100%" gap={6}>
        <VStack justify="flex-start" align="flex-start" gap={4} w="100%">
          <Heading>Préstamo {item && `de ${item.name}`}</Heading>
          <Text fontSize="md" color="gray.600">
            {loan.status}
          </Text>
          <HStack justify="flex-start" align="flex-start" gap={4} w="100%">
            <Flex maxW="200px">
              <ItemImage item={item as Item} type={toItemType(loan.itemType)} />
            </Flex>
            <VStack justify="flex-start" align="flex-start" gap={2} w="100%">
              <Heading as="h2" size="lg">
                Información del ítem
              </Heading>
              {item && (
                <VStack
                  justify="flex-start"
                  align="flex-start"
                  gap={2}
                  w="100%"
                >
                  <HStack>
                    <Text fontWeight="bold">Nombre:</Text>
                    <Text>{item.name}</Text>
                  </HStack>
                  <HStack
                    justify="flex-start"
                    align="flex-start"
                    gap={2}
                    w="100%"
                  >
                    <Text fontWeight="bold">Descripción:</Text>
                    <ItemDescription description={item?.description || "N/A"} />
                  </HStack>
                  <HStack>
                    <Text fontWeight="bold">Tipo:</Text>
                    <Text>{loan.itemType}</Text>
                  </HStack>
                  <CustomButton
                    onClick={() =>
                      void navigate(
                        `/catalogo/${loan.itemType.toLowerCase()}/${loan.itemId}`,
                      )
                    }
                  >
                    Ver más información del ítem
                  </CustomButton>
                </VStack>
              )}
            </VStack>
          </HStack>
        </VStack>
        <VStack>
          <Heading as="h2" size="lg">
            {loan.code}
          </Heading>
          <LoanQR loanCode={loan.code} size="md" />
        </VStack>
      </HStack>
      <VStack maxW="100%" direction="column" gap={4}>
        <Heading as="h2" size="lg">
          Fechas del préstamo
        </Heading>
        <DatesTable loan={loan} />
      </VStack>
    </Flex>
  );
}

function DatesTable({ loan }: { loan: LoanResponse }) {
  const dates = [
    { label: "Fecha de solicitud", value: loan.requestDate },
    { label: "Fecha de cancelación", value: loan.cancelDate },
    { label: "Fecha de rechazo", value: loan.rejectionDate },
    { label: "Fecha de inicio", value: loan.startDate },
    { label: "Fecha de devolución", value: loan.dueDate },
    { label: "Fecha de devolución efectiva", value: loan.returnDate },
  ];

  return (
    <Table.Root
      size="sm"
      variant="outline"
      borderRadius="md"
      overflow="hidden"
      maxW="100%"
    >
      <Table.Body>
        {dates
          .filter((date) => date.value)
          .map((date, index) => (
            <Table.Row key={index}>
              <Table.Cell bgColor="principal.100" fontWeight="semibold" w="40%">
                {date.label}
              </Table.Cell>
              <Table.Cell>{date.value && parseDate(date.value)}</Table.Cell>
            </Table.Row>
          ))}
      </Table.Body>
    </Table.Root>
  );
}
