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
import { useUser } from "@/modules/users/hooks/useUser";
import { useAuth } from "@/modules/core/context/useAuth";
import type { Book } from "@/modules/catalog/types/book";
import type { BoardGame } from "@/modules/catalog/types/boardgame";
import type { Movie } from "@/modules/catalog/types/movie";
import type { Series } from "@/modules/catalog/types/series";
import type { VideoGame } from "@/modules/catalog/types/videogame";
import { mainContainerStyles } from "@/styles/styles";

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
    <Flex {...mainContainerStyles} maxW="520px" minH="400px">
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
          <VStack justify="flex-start" align="flex-start" gap={4} w="100%">
            <HStack
              justify="space-between"
              align="stretch"
              w="100%"
              gap={6}
            >
              <VStack
                justify="space-between"
                align="flex-start"
                w="100%"
                flex={1}
              >
                <Heading>Préstamo #{loan.code}</Heading>
                <VStack
                  justify="flex-start"
                  align="flex-start"
                  gap={4}
                  w="100%"
                >
                  <Heading as="h2" size="lg">
                    Estado del préstamo
                  </Heading>
                  <HStack justify="space-between" align="center" w="100%">
                    <LoanStatusTag loanStatus={loan.status} />
                    {loan.status !== "RETURNED" && (
                      <CustomButton
                        onClick={() =>
                          console.log("Cambiar estado del préstamo")
                        }
                      >
                        Cambiar estado del préstamo
                      </CustomButton>
                    )}
                  </HStack>
                </VStack>
              </VStack>
              <VStack>
                <Heading as="h2" size="lg">
                  Código QR
                </Heading>
                <LoanQR loanCode={loan.code} size="md" />
              </VStack>
            </HStack>
            <HStack
              justify="flex-start"
              align="flex-start"
              gap={4}
              w="100%"
            >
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
                gap={6}
                w="100%"
              >
                <ItemInfo item={item} loan={loan} />
              </VStack>

              {isItemError && (
                <VStack gap={1}>
                  <Text color="rojo.500" fontWeight="bold">
                    Ha ocurrido un error al cargar la información del ítem.
                  </Text>
                </VStack>
              )}
            </HStack>
            <UserInfo username={loan.username} />
            <VStack maxW="100%" direction="column" gap={4}>
              <Heading as="h2" size="lg">
                Fechas del préstamo
              </Heading>
              <DatesTable loan={loan} />
            </VStack>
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

function ItemInfo({
  item,
  loan,
}: {
  item: Book | BoardGame | Movie | RolGame | Series | VideoGame | undefined;
  loan: LoanResponse;
}) {
  const navigate = useNavigate();
  return (
    <VStack justify="flex-start" align="flex-start" gap={4} w="100%">
      <Heading as="h2" size="lg">
        Información del ítem
      </Heading>
      {item && (
        <VStack justify="flex-start" align="flex-start" gap={2} w="100%">
          <HStack>
            <Text fontWeight="bold">Tipo:</Text>
            <ItemTypeLink itemType={loan.itemType} />
          </HStack>
          <HStack justify="flex-start" align="flex-start" gap={2} w="100%">
            <Text fontWeight="bold">Descripción:</Text>
            <ItemDescription description={item?.description || "N/A"} />
          </HStack>
          <HStack justify="flex-start" align="flex-start" gap={2} w="100%">
            <Text fontWeight="bold">Sección:</Text>
            <Text>{item.section?.name}</Text>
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
    </VStack>
  );
}

function UserInfo({ username }: { username: string }) {
  const { data: user, isLoading, isError } = useUser(username);
  const { isAdmin } = useAuth();
  const navigate = useNavigate();

  if (!isAdmin) return null;

  return (
    <VStack gap={4} w="100%" align="flex-start">
      <Heading as="h2" size="lg">
        Información del usuario
      </Heading>

      {isLoading && (
        <VStack gap={4}>
          <Spinner size="xl" color="principal.500" />
          <TextSecondary>Cargando información del usuario...</TextSecondary>
        </VStack>
      )}

      {isError && (
        <VStack gap={1}>
          <Text color="rojo.500" fontWeight="bold">
            Ha ocurrido un error al cargar la información del usuario. Inténtalo
            de nuevo más tarde.
          </Text>
        </VStack>
      )}

      {!isLoading && !isError && user && (
        <VStack gap={4} w="100%" align="flex-start">
          <VStack gap={2} w="100%" justify="flex-start" align="flex-start">
            <HStack justify="flex-start" align="flex-start" gap={2} w="100%">
              <Text fontWeight="bold">Nombre de usuario:</Text>
              <Text>{user.username}</Text>
            </HStack>
            <HStack justify="flex-start" align="flex-start" gap={2} w="100%">
              <Text fontWeight="bold">Nombre completo:</Text>
              <Text>
                {user.name} {user.surname}
              </Text>
            </HStack>
            <HStack justify="flex-start" align="flex-start" gap={2} w="100%">
              <Text fontWeight="bold">Correo electrónico:</Text>
              <Text>{user.email}</Text>
            </HStack>
          </VStack>
          <CustomButton
            onClick={() => void navigate(`/admin/usuarios/${user.username}`)}
          >
            Ver más
          </CustomButton>
        </VStack>
      )}
    </VStack>
  );
}
