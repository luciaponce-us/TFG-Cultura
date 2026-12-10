import {
  Flex,
  Heading,
  HStack,
  Link,
  Separator,
  Spinner,
  Table,
  Text,
  VStack,
} from "@chakra-ui/react";
import { IconMail, IconPhone } from "@tabler/icons-react";
import { useNavigate, useParams } from "react-router-dom";

import {
  ItemImage,
  ItemImagePlaceholder,
  ItemDescription,
} from "@/modules/catalog/components";
import { useItem } from "@/modules/catalog/hooks";
import { getItemUrl } from "@/modules/catalog/utils/item.utils";
import type { AnyItem } from "@/modules/catalog/types";

import { useAuth } from "@/modules/core/context/useAuth";
import {
  CustomAvatar,
  CustomButton,
  TextSecondary,
} from "@/modules/core/components";
import { parseDate } from "@/modules/core/utils/utils";

import { parseRole } from "@/modules/users/utils";
import { useUser } from "@/modules/users/hooks";

import { mainContainerStyles, pulsableAreaStyle } from "@/styles/styles";

import { ItemTypeLink, LoanQR, LoanStatusTag } from "../components";
import { useLoanByCode, useUpdateLoanStatus } from "../hooks";
import { getAdmisibleStatusesForUpdate } from "../utils/status";
import { toItemType } from "../utils/parsers";
import type { LoanStatus, LoanResponse } from "../types";
import { useState } from "react";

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
  const { isAdmin } = useAuth();

  return (
    <Flex {...mainContainerStyles} maxW="520px" minH="400px">
      <Link onClick={() => window.history.back()} color="principal.800">
        🡰 Volver atrás
      </Link>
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
            <HStack justify="space-between" align="stretch" w="100%" gap={6}>
              <VStack
                justify="space-between"
                align="flex-start"
                w="100%"
                flex={1}
              >
                <Heading>Préstamo #{loan.code}</Heading>
                <Separator variant="solid" color="principal.800" w="100%" />
                <LoanStatus loan={loan} />
              </VStack>
              <LoanQR loanCode={loan.code} size="md" />
            </HStack>
            <Separator variant="solid" color="principal.800" w="100%" />
            <LoanItem loan={loan} item={item} isItemError={isItemError} />
            {isAdmin && (
              <>
                <Separator variant="solid" color="principal.800" w="100%" />
                <UserInfo username={loan.username} />
              </>
            )}
            <Separator variant="solid" color="principal.800" w="100%" />
            <LoanDates loan={loan} />
          </VStack>
        </>
      )}
    </Flex>
  );
}

function LoanStatus({ loan }: { loan: LoanResponse }) {
  const [newStatus, setNewStatus] = useState<LoanStatus>();
  const { mutateAsync: updateLoanStatus, isPending } = useUpdateLoanStatus(
    loan.code,
    newStatus,
  );
  const { isAdmin } = useAuth();
  const admissibleStatuses = getAdmisibleStatusesForUpdate(
    loan.status,
    isAdmin,
  );
  const isReturnLate =
    loan.dueDate !== null &&
    loan.returnDate !== null &&
    new Date(loan.returnDate).getTime() > new Date(loan.dueDate).getTime();

  return (
    <VStack justify="flex-start" align="flex-start" gap={2} w="100%">
      <Heading as="h2" size="lg">
        Estado del préstamo
      </Heading>
      <HStack justify="space-between" align="center" w="100%">
        <HStack gap={2} justify="flex-start" align="center" flexWrap="wrap">
          <LoanStatusTag loanStatus={loan.status} />
          {isReturnLate && (
            <Text color="rojo.500" fontWeight="bold">
              ⚠️ Con retraso
            </Text>
          )}
        </HStack>
        <HStack gap={2} justify="flex-end" align="center" flexWrap="wrap">
          {admissibleStatuses.map((status) => (
            <CustomButton
              key={status.value}
              onClick={() => {
                setNewStatus(status.value);
                void updateLoanStatus().then(() => {
                  setNewStatus(undefined);
                });
              }}
              loading={isPending}
              color={status.color}
            >
              {status.label}
            </CustomButton>
          ))}
        </HStack>
      </HStack>
    </VStack>
  );
}

function LoanItem({
  loan,
  item,
  isItemError,
}: {
  loan: LoanResponse;
  item: AnyItem | undefined;
  isItemError: boolean;
}) {
  return (
    <HStack justify="flex-start" align="stretch" gap={4} w="100%">
      <Flex maxW="200px">
        {item ? (
          <ItemImage item={item} type={toItemType(loan.itemType)} />
        ) : (
          <ItemImagePlaceholder type={toItemType(loan.itemType)} />
        )}
      </Flex>
      <ItemInfo item={item} loan={loan} />

      {isItemError && (
        <VStack gap={1}>
          <Text color="rojo.500" fontWeight="bold">
            Ha ocurrido un error al cargar la información del ítem.
          </Text>
        </VStack>
      )}
    </HStack>
  );
}

function LoanDates({ loan }: { loan: LoanResponse }) {
  const { isAdmin } = useAuth();
  const isReturnLate =
    loan.dueDate !== null &&
    loan.returnDate !== null &&
    new Date(loan.returnDate).getTime() > new Date(loan.dueDate).getTime();
  const dates: {
    label: string;
    value: string | null;
    color?: "rojo.500";
  }[] = [
    { label: "Fecha de solicitud", value: loan.requestDate },
    { label: "Fecha de cancelación", value: loan.cancelDate },
    { label: "Fecha de rechazo", value: loan.rejectionDate },
    { label: "Fecha de inicio", value: loan.startDate },
    {
      label: "Fecha de devolución",
      value: loan.dueDate,
      color: loan.status === "OVERDUE" ? "rojo.500" : undefined,
    },
    {
      label: "Fecha de devolución efectiva",
      value: loan.returnDate,
      color: isReturnLate ? "rojo.500" : undefined,
    },
  ];

  function getInterestingDates(status: LoanStatus) {
    switch (status) {
      case "REQUESTED":
        return [dates[0]];
      case "CANCELLED":
        return [dates[0], dates[1]];
      case "REJECTED":
        return [dates[0], dates[2]];
      case "ACTIVE":
        return [dates[3], dates[4]];
      case "OVERDUE":
        return [dates[4]];
      case "RETURNED":
        return [dates[4], dates[5]];
      default:
        return [];
    }
  }

  const datesToShow = isAdmin ? dates : getInterestingDates(loan.status);

  return (
    <VStack maxW="100%" direction="column" gap={4}>
      <Heading as="h2" size="lg">
        Fechas del préstamo
      </Heading>
      <Table.Root
        size="sm"
        variant="outline"
        borderRadius="md"
        overflow="hidden"
        maxW="100%"
      >
        <Table.Body>
          {datesToShow
            .filter((date) => date.value)
            .map((date, index) => (
              <Table.Row key={index}>
                <Table.Cell
                  bgColor="principal.100"
                  fontWeight="semibold"
                  w="40%"
                >
                  {date.label}
                </Table.Cell>
                <Table.Cell color={date.color}>
                  {date.value && parseDate(date.value)}
                </Table.Cell>
              </Table.Row>
            ))}
        </Table.Body>
      </Table.Root>
    </VStack>
  );
}

function ItemInfo({
  item,
  loan,
}: {
  item: AnyItem | undefined;
  loan: LoanResponse;
}) {
  const navigate = useNavigate();
  const itemDetails = [
    { label: "Tipo", value: <ItemTypeLink itemType={loan.itemType} /> },
    { label: "Sección", value: <Text>{item?.section?.name}</Text> },
    {
      label: "Descripción",
      value: <ItemDescription description={item?.description || "N/A"} />,
    },
  ];

  return (
    <VStack gap={4} flex={1} align="flex-start">
      <Heading as="h2" size="lg">
        Información {item ? `de "${item.name}"` : "del ítem"}
      </Heading>
      {item && (
        <VStack justify="space-between" flex={1} gap={4} w="100%">
          <VStack gap={2} justify="flex-start" align="flex-start" w="100%">
            {itemDetails.map((detail, index) => (
              <HStack key={index} align="flex-start">
                <Text fontWeight="bold">{detail.label}:</Text>
                {detail.value}
              </HStack>
            ))}
          </VStack>

          <CustomButton
            alignSelf="flex-end"
            onClick={() =>
              void navigate(getItemUrl(item, toItemType(loan.itemType)))
            }
          >
            Ver más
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

  async function navigateToUser() {
    window.scrollTo({ top: 0, left: 0 });
    await navigate(`/admin/usuarios/${username}`);
  }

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
        <HStack
          gap={4}
          align="flex-start"
          {...pulsableAreaStyle}
          onClick={() => void navigateToUser()}
        >
          <CustomAvatar
            src={user.avatar}
            name={`${user.name} ${user.surname}`}
            loading={isLoading}
            w="72px"
            h="72px"
            flexShrink={0}
          />
          <VStack
            gap={2}
            justify="flex-start"
            align="flex-start"
            flex={1}
            minW={0}
          >
            <Text fontWeight="bold" fontSize="md" overflowWrap="anywhere">
              {user.name} {user.surname}
            </Text>
            <HStack gap={6} align="flex-start" w="100%" minW={0} px={2}>
              <VStack gap={1} align="flex-start" minW={0}>
                <Text>@{user.username}</Text>
                <Text>{parseRole(user.role)}</Text>
              </VStack>
              <VStack gap={1} align="flex-start" minW={0}>
                <HStack color="principal.800" minW={0}>
                  <IconMail />
                  <Text overflowWrap="anywhere" color="text.body">
                    {user.email}
                  </Text>
                </HStack>
                <HStack color="principal.800">
                  <IconPhone /> <Text color="text.body">{user.phone}</Text>
                </HStack>
              </VStack>
            </HStack>
          </VStack>
        </HStack>
      )}
    </VStack>
  );
}
