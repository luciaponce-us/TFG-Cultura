import type { LoanStatus } from "../types";
import { statusToVerb } from "./parsers";

export function getAdmisibleStatusesForUpdateByAdmin(
  status: LoanStatus,
): { value: LoanStatus; label: string; color: string }[] {
  switch (status) {
    case "REQUESTED":
      return [
        { value: "ACTIVE", label: statusToVerb("ACTIVE"), color: "verde" },
        { value: "REJECTED", label: statusToVerb("REJECTED"), color: "rojo" },
      ];

    case "ACTIVE":
    case "OVERDUE":
      return [
        { value: "RETURNED", label: statusToVerb("RETURNED"), color: "verde" },
      ];
    default:
      return [];
  }
}
