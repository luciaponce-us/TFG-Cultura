import type { ItemType } from "@/modules/catalog/types";
import type { LoanItemType, LoanStatus } from "../types";
import { COLORS } from "@/styles/theme";

export function toItemType(loanItemType: LoanItemType): ItemType {
  switch (loanItemType) {
    case "BOARDGAME":
      return "BOARD_GAME";
    case "BOOK":
      return "BOOK";
    case "MOVIE":
      return "MOVIE";
    case "ROLGAME":
      return "ROL_GAME";
    case "SERIES":
      return "SERIES";
    case "VIDEOGAME":
      return "VIDEO_GAME";
  }
}

export function parseLoanStatus(status: LoanStatus): string {
  switch (status) {
    case "REQUESTED":
      return "SOLICITADO";
    case "CANCELLED":
      return "CANCELADO";
    case "ACTIVE":
      return "ACTIVO";
    case "REJECTED":
      return "RECHAZADO";
    case "OVERDUE":
      return "ATRASADO";
    case "RETURNED":
      return "DEVUELTO";
  }
}

export function parseLoanStatusTag(status: LoanStatus): {
  label: string;
  color: string;
} {
  let color = "";
  switch (status) {
    case "REQUESTED":
      color = COLORS.SECUNDARIO;
      break;
    case "CANCELLED":
      color = COLORS.ROJO;
      break;
    case "ACTIVE":
      color = COLORS.VERDE;
      break;
    case "REJECTED":
      color = COLORS.ROJO;
      break;
    case "OVERDUE":
      color = COLORS.ROJO;
      break;
    case "RETURNED":
      color = COLORS.PRINCIPAL;
      break;
  }
  return { label: parseLoanStatus(status), color: color };
}

export function statusToVerb(status: LoanStatus): string {
  switch (status) {
    case "CANCELLED":
      return "Cancelar";
    case "ACTIVE":
      return "Aceptar";
    case "REJECTED":
      return "Rechazar";
    case "RETURNED":
      return "Marcar como devuelto";
    default:
      return "";
  }
}
