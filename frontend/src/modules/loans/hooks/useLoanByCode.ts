import { useAuth } from "@/modules/core/context/useAuth";
import { useQuery } from "@tanstack/react-query";
import { fetchLoanByCode } from "../service/loan.service";

export function useLoanByCode(loanCode: string | undefined) {
  const { token } = useAuth();

  return useQuery({
    queryKey: ["loans", loanCode],
    queryFn: async () => {
      if (!loanCode || !token) {
        return undefined;
      }
      return await fetchLoanByCode(token, loanCode);
    },
    enabled: !!loanCode && !!token,
  });
}
