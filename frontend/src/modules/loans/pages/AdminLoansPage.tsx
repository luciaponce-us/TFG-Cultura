import { useState, type Dispatch, type SetStateAction } from "react";
import { useLoans } from "../hooks/useLoans";
import {
  Flex,
  Grid,
  Heading,
  Link,
  Spinner,
  Table,
  VStack,
} from "@chakra-ui/react";
import { SideBar } from "@/modules/core/components/SideBar";
import {
  CustomButton,
  CustomPagination,
  CustomSearchBar,
  TextSecondary,
} from "@/modules/core/components";
import { mainContainerStyles } from "@/styles/styles";
import { useNavigate } from "react-router-dom";
import type { LoanResponse } from "../types";
import { parseDate, useIsMobile } from "@/modules/core/utils/utils";
import { useItem } from "@/modules/catalog/hooks/useItem";
import { LoanStatusTag } from "../components";

export function AdminLoansPage() {
  const [page, setPage] = useState(0);
  const defaultFilters = { username: "", itemId: "" };
  const [filters, setFilters] = useState(defaultFilters);
  function clearFilters() {
    setFilters(defaultFilters);
  }
  const navigate = useNavigate();

  const {
    data: loansData,
    isLoading,
    isError,
  } = useLoans(page, 12, filters.username, filters.itemId);

  const loans = loansData?.content || [];

  return (
    <Grid
      templateColumns={{
        base: "1fr",
        md: "1fr 4fr",
      }}
      gap={10}
      flex={1}
      w="100%"
    >
      <SideBar>
        <VStack align="start" gap={4} w="100%" minW="210px">
          <Heading as="h1">Filtros</Heading>
          <Link
            variant="underline"
            color="principal.500"
            onClick={clearFilters}
          >
            Eliminar filtros
          </Link>
          <FiltersSection
            filters={filters}
            setFilters={setFilters}
            setPage={setPage}
          />
        </VStack>
      </SideBar>

      <Flex {...mainContainerStyles} align="center" minH="80vh">
        <Heading as="h1" textAlign="center">
          Administración de préstamos
        </Heading>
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
        {!isLoading && loans.length === 0 && !isError && (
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
    </Grid>
  );
}

function FiltersSection({
  filters,
  setFilters,
  setPage,
}: {
  filters: { username: string; itemId: string };
  setFilters: Dispatch<SetStateAction<{ username: string; itemId: string }>>;
  setPage: Dispatch<SetStateAction<number>>;
}) {
  return (
    <VStack w="100%" gap={3} align="stretch">
      <CustomSearchBar
        placeholder="Buscar por nombre de usuario..."
        onChange={(e) => {
          setPage(0);
          setFilters({ ...filters, username: e.currentTarget.value });
        }}
        value={filters.username}
      />
      <CustomSearchBar
        placeholder="Buscar por ID de ítem..."
        onChange={(e) => {
          setPage(0);
          setFilters({ ...filters, itemId: e.currentTarget.value });
        }}
        value={filters.itemId}
      />
    </VStack>
  );
}

function LoansTable({ loans }: { readonly loans: LoanResponse[] }) {
  const isMobile = useIsMobile() ?? false;
  const mobileHeaders = ["Código", "Usuario", "Ítem", "Estado"];
  const defaultHeaders = [
    "Código",
    "Usuario",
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
        { key: "username", content: loan.username },
        { key: "item", content: itemName },
        { key: "status", content: <LoanStatusTag loanStatus={loan.status} /> },
      ]
    : [
        { key: "code", content: loan.code },
        { key: "username", content: loan.username },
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
