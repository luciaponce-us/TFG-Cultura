import { useState } from "react";
import {
  Flex,
  Heading,
  HStack,
  Spinner,
  Table,
  Text,
  VStack,
} from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";

import { useItem } from "@/modules/catalog/hooks";

import { useAuth } from "@/modules/core/context/useAuth";
import {
  CustomButton,
  CustomPagination,
  TextSecondary,
} from "@/modules/core/components";
import { parseDate, useIsMobile } from "@/modules/core/utils/utils";

import { mainContainerStyles } from "@/styles/styles";

import { LoanStatusTag } from "../components";
import { useMyLoans } from "../hooks";
import type { LoanResponse } from "../types";

export function MyLoansPage() {
  const { token, user } = useAuth();
  const [page, setPage] = useState(0);
  const { data: loansData, isLoading, isError } = useMyLoans(page, 12);
  const navigate = useNavigate();

  const loans = loansData?.content || [];

  return (
    <Flex {...mainContainerStyles} align="center">
      <Heading as="h1" textAlign="center">
        Mis préstamos
      </Heading>
      {!isLoading && !isError && (!token || !user) && (
        <VStack
          gap={4}
          w="100%"
          h="100%"
          justify="center"
          align="center"
          flex={1}
        >
          <Text color="rojo.500">
            Debes iniciar sesión para ver tus préstamos.
          </Text>
          <HStack gap={4}>
            <CustomButton onClick={() => void navigate("/iniciar-sesion")}>
              Iniciar sesión
            </CustomButton>
            <CustomButton onClick={() => void navigate(-1)}>
              Volver atrás
            </CustomButton>
          </HStack>
        </VStack>
      )}
      {isLoading && (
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
            <TextSecondary>Cargando préstamos...</TextSecondary>
          </VStack>
          <CustomButton onClick={() => void navigate(-1)}>
            Volver atrás
          </CustomButton>
        </VStack>
      )}
      {isError && (
        <VStack
          gap={8}
          w="100%"
          h="100%"
          justify="center"
          align="center"
          flex={1}
        >
          <TextSecondary color="rojo.500">
            Error al cargar los préstamos.
          </TextSecondary>
          <CustomButton onClick={() => void navigate(-1)}>
            Volver atrás
          </CustomButton>
        </VStack>
      )}
      {!isLoading && loans.length === 0 && !isError && token && user && (
        <TextSecondary textAlign="center" w="100%">
          No se encontraron préstamos.
        </TextSecondary>
      )}
      {!isLoading && loans.length > 0 && <LoansTable loans={loans} />}
      {loansData?.content && loansData.totalPages > 1 && (
        <CustomPagination
          setPage={setPage}
          page={page}
          totalElements={loansData.totalElements}
          size={loansData.size}
        />
      )}
    </Flex>
  );
}

function LoansTable({ loans }: { readonly loans: LoanResponse[] }) {
  const isMobile = useIsMobile() ?? false;
  const mobileHeaders = ["Código", "Ítem", "Estado"];
  const defaultHeaders = [
    "Código",
    "Ítem",
    "Sección",
    "Fecha",
    "Estado",
    "Devolución",
  ];
  const headers = isMobile ? mobileHeaders : defaultHeaders;

  return (
    <Table.ScrollArea borderWidth="1px" rounded="md" w="100%" overflowX="auto">
      <Table.Root size="sm" stickyHeader showColumnBorder>
        <Table.Header>
          <Table.Row bg="principal.200">
            {headers.map((header) => (
              <Table.ColumnHeader
                fontWeight="bold"
                textAlign="center"
                key={header}
              >
                {header}
              </Table.ColumnHeader>
            ))}
          </Table.Row>
        </Table.Header>

        <Table.Body>
          {loans.map((loan) => (
            <LoanRow key={loan.id} loan={loan} isMobile={isMobile} />
          ))}
        </Table.Body>
      </Table.Root>
    </Table.ScrollArea>
  );
}

function LoanRow({
  loan,
  isMobile,
}: {
  loan: LoanResponse;
  isMobile: boolean;
}) {
  const navigate = useNavigate();
  const { data: item, isLoading: itemIsLoading } = useItem(
    loan.itemId,
    loan.itemType,
  );
  const itemName = itemIsLoading
    ? "Cargando..."
    : item?.name || "Ítem no encontrado";
  const itemSection = itemIsLoading
    ? "Cargando..."
    : item?.section?.name || "Sección no encontrada";

  const returnDate =
    loan.status === "RETURNED"
      ? `✅ ${loan.returnDate ? parseDate(loan.returnDate) : "-"}`
      : loan.status === "OVERDUE"
        ? `⚠️ ${loan.dueDate ? parseDate(loan.dueDate) : "-"}`
        : loan.dueDate
          ? parseDate(loan.dueDate)
          : "-";

  const cells = isMobile
    ? [
        { key: "code", content: loan.code },
        { key: "item", content: itemName },
        { key: "status", content: <LoanStatusTag loanStatus={loan.status} /> },
      ]
    : [
        { key: "code", content: loan.code },
        { key: "item", content: itemName },
        { key: "section", content: itemSection },
        { key: "requestDate", content: parseDate(loan.requestDate) },
        { key: "status", content: <LoanStatusTag loanStatus={loan.status} /> },
        { key: "returnDate", content: returnDate },
      ];

  return (
    <Table.Row
      key={loan.id}
      _hover={{ bg: "principal.50" }}
      cursor="pointer"
      onClick={() => void navigate(`/prestamos/${loan.code}`)}
    >
      {cells.map((cell) => (
        <Table.Cell key={cell.key} textAlign="center" justifyItems="center">
          {cell.content}
        </Table.Cell>
      ))}
    </Table.Row>
  );
}
