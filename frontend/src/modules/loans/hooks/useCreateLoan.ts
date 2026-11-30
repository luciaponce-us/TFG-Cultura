import { useAuth } from "@/modules/core/context/useAuth";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { LoanCreateRequest } from "../types";
import { toaster } from "@/modules/core/components/toaster/toaster";
import { createLoan } from "../service/loan.service";
import { isApiError } from "@/modules/core/utils/utils";

export function useCreateLoan(
  loanData: LoanCreateRequest
) {
  const { token } = useAuth();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      if (!token) {
        toaster.create({
          title: "Inicia sesión para pedir un préstamo",
          description:
            "Necesitas iniciar sesión para solicitar un nuevo préstamo.",
          type: "error",
        });
        return;
      }

      return createLoan(token, loanData);
    },
    onSuccess: async (loan) => {
      await queryClient.invalidateQueries({ queryKey: ["loans"] });
      return loan;
    },
    onError: (error) => {
      console.error("Error al crear préstamo:", error);

      if (isApiError(error)) {
        toaster.create({
          title: "Error al solicitar préstamo",
          description: error.message,
          type: "error",
        });
        return;
      }

      toaster.create({
        title: "Error al solicitar préstamo",
        description:
          "Ocurrió un error inesperado al crear el préstamo. Inténtalo de nuevo más tarde.",
        type: "error",
      });
    },
  });
}
