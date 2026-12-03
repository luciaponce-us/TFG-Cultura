import { useNavigate, useParams } from "react-router-dom";
import { useLoanByCode } from "../hooks/useLoanByCode";
import { useItem } from "@/modules/catalog/hooks/useItem";
import {
  Flex,
  Heading,
  HStack,
  VStack,
  Text,
  Table,
  Spinner,
} from "@chakra-ui/react";
import { ItemTypeLink, LoanQR, LoanStatusTag } from "../components";
import { ItemImage } from "@/modules/catalog/components/ItemImage";
import { type LoanResponse } from "../types";
import { toItemType } from "../utils/parsers";
import {
  ItemDescription,
  ItemImagePlaceholder,
} from "@/modules/catalog/components";
import { CustomButton, TextSecondary } from "@/modules/core/components";
import { parseDate } from "@/modules/core/utils/utils";
import type { RolGame } from "@/modules/catalog/types/rolgame";

export function LoanPage() {
  const { loanCode } = useParams<{ loanCode: string }>();
  const {
    data: loan,
    isLoading,
    isError: loanFetchError,
  } = useLoanByCode(loanCode);
  const {
    data: item,
    isLoading: isItemLoading,
    isError: itemFetchError,
  } = useItem(loan?.itemId, loan?.itemType);
  const navigate = useNavigate();
  const loading = isLoading || isItemLoading;
  const isLoanError = loanFetchError || (loan === undefined && !isLoading);
  const isItemError = itemFetchError || (item === undefined && !isItemLoading);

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
      minH="400px"
    >
      {loading && (
        <VStack
          gap={8}
          w="100%"
          h="100%"
          justify="center"
          align="center"
          flex={1}
        >
          <VStack gap={4}>
            <Spinner size="xl" color="principal.500" />
            <TextSecondary>Cargando información del préstamo...</TextSecondary>
          </VStack>
          <CustomButton onClick={() => void navigate(-1)}>
            Volver atrás
          </CustomButton>
        </VStack>
      )}
      {isLoanError && (
        <VStack
          gap={8}
          w="100%"
          h="100%"
          justify="center"
          align="center"
          flex={1}
        >
          <VStack gap={1}>
            <Text color="rojo.500" fontWeight="bold">
              Ha ocurrido un error al cargar la información del préstamo.
            </Text>
            <Text color="rojo.500" fontWeight="bold">
              Inténtalo de nuevo más tarde.
            </Text>
          </VStack>
          <CustomButton onClick={() => void navigate(-1)}>
            Volver atrás
          </CustomButton>
        </VStack>
      )}
      {!loading && !isLoanError && loan && (
        <>
          <HStack justify="space-between" align="flex-start" w="100%" gap={6}>
            <VStack justify="flex-start" align="flex-start" gap={4} w="100%">
              <Heading>Préstamo {item && `de ${item.name}`}</Heading>
              <LoanStatusTag loanStatus={loan.status} />
              <HStack justify="flex-start" align="flex-start" gap={4} w="100%">
                <Flex maxW="200px">
                  {item ? (
                    <ItemImage item={item} type={toItemType(loan.itemType)} />
                  ) : (
                    <ItemImagePlaceholder type={toItemType(loan.itemType)} />
                  )}
                </Flex>
                <VStack
                  justify="flex-start"
                  align="flex-start"
                  gap={2}
                  w="100%"
                >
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
                        <Text fontWeight="bold">Tipo:</Text>
                        <ItemTypeLink itemType={loan.itemType} />
                      </HStack>
                      <HStack
                        justify="flex-start"
                        align="flex-start"
                        gap={2}
                        w="100%"
                      >
                        <Text fontWeight="bold">Descripción:</Text>
                        <ItemDescription
                          description={item?.description || "N/A"}
                        />
                      </HStack>

                      <CustomButton
                        onClick={() =>
                          void navigate(
                            loan.itemType == "ROLGAME"
                              ? `/catalogo/rol/${(item as RolGame).saga.id}`
                              : `/catalogo/${loan.itemType.toLowerCase()}/${loan.itemId}`,
                          )
                        }
                      >
                        Ver más información del ítem
                      </CustomButton>
                    </VStack>
                  )}

                  {isItemError && (
                    <VStack gap={1}>
                      <Text color="rojo.500" fontWeight="bold">
                        Ha ocurrido un error al cargar la información del ítem.
                      </Text>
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
        </>
      )}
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
