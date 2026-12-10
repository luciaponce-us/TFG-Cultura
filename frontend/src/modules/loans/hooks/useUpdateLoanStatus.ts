import { useAuth } from "@/modules/core/context/useAuth";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toaster } from "@/modules/core/components";
import { updateLoanStatus } from "../service/loan.service";
import { isApiError } from "@/modules/core/utils/utils";
import type { LoanStatus } from "../types";

export function useUpdateLoanStatus(
  loanCode: string | undefined,
  newStatus: LoanStatus | undefined,
) {
  const { token } = useAuth();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      if (!loanCode) {
        toaster.create({
          title: "Préstamo no válido",
          description:
            "No se proporcionó un código de préstamo válido para actualizar.",
          type: "error",
        });
        return;
      }
      if (!token) {
        toaster.create({
          title: "Inicia sesión para actualizar préstamos",
          description: "Necesitas iniciar sesión para actualizar un préstamo.",
          type: "error",
        });
        return;
      }
      if (!newStatus) {
        toaster.create({
          title: "Estado no válido",
          description:
            "No se proporcionó un estado válido para actualizar el préstamo.",
          type: "error",
        });
        return;
      }

      return updateLoanStatus(token, loanCode, newStatus);
    },
    onSuccess: async () => {
      toaster.create({
        title: "Préstamo actualizado",
        description: "El préstamo se ha actualizado correctamente.",
      });

      await queryClient.invalidateQueries({ queryKey: ["loans"] });
    },
    onError: (error) => {
      console.error("Error al actualizar préstamo:", error);
      const message = isApiError(error)
        ? error.message
        : "Ocurrió un error inesperado al actualizar el préstamo. Por favor, inténtalo de nuevo más tarde.";

      toaster.create({
        title: "Error al actualizar préstamo",
        description: message,
        type: "error",
      });
    },
  });
}
