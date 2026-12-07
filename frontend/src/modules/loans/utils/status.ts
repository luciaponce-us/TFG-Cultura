import type { LoanStatus } from "../types";
import { statusToVerb } from "./parsers";

export function getAdmisibleStatusesForUpdate(
  status: LoanStatus,
  isAdmin: boolean,
): { value: LoanStatus; label: string; color: string }[] {
  if (isAdmin) {
    switch (status) {
      case "REQUESTED":
        return [
          { value: "ACTIVE", label: statusToVerb("ACTIVE"), color: "verde" },
          { value: "REJECTED", label: statusToVerb("REJECTED"), color: "rojo" },
        ];

      case "ACTIVE":
      case "OVERDUE":
        return [
          {
            value: "RETURNED",
            label: statusToVerb("RETURNED"),
            color: "verde",
          },
        ];
      default:
        return [];
    }
  } else {
    switch (status) {
      case "REQUESTED":
        return [
          {
            value: "CANCELLED",
            label: statusToVerb("CANCELLED"),
            color: "rojo",
          },
        ];
      default:
        return [];
    }
  }
}
