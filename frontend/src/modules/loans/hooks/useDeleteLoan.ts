import { useMutation, useQueryClient } from "@tanstack/react-query";

import { toaster } from "@/modules/core/components";
import { useAuth } from "@/modules/core/context/useAuth";

import { deleteLoan } from "../service/loan.service";
import {
  isApiError,
  isDeactivatedUserError,
  throwDeactivatedUserError,
} from "@/modules/core/utils/utils";

export function useDeleteLoan() {
  const { token } = useAuth();
  const queryClient = useQueryClient();

  return useMutation<void, Error, { loanCode: string }>({
    mutationFn: async ({ loanCode }) => {
      if (!token) {
        toaster.create({
          title: "Inicia sesión para eliminar préstamos",
          description:
            "Necesitas iniciar sesión para eliminar este préstamo.",
          type: "error",
        });
        return;
      }

      await deleteLoan(token, loanCode);
    },
    onSuccess: async () => {
      toaster.create({
        title: "Préstamo eliminado",
        description: "El préstamo se ha eliminado correctamente.",
      });

      await queryClient.invalidateQueries({ queryKey: ["loans"] });
    },
    onError: (error) => {
      console.error("Error al eliminar préstamo:", error);
      if (isApiError(error) && isDeactivatedUserError(error)) {
        throwDeactivatedUserError(error);
        return;
      }

      toaster.create({
        title: "Error al eliminar préstamo",
        description:
          "Ocurrió un error al eliminar el préstamo. Inténtalo de nuevo.",
        type: "error",
      });
    },
  });
}
