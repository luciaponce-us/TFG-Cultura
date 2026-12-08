import { useAuth } from "@/modules/core/context/useAuth";
import { useQuery } from "@tanstack/react-query";
import { fetchAllLoans } from "../service/loan.service";

export function useLoans(
  page?: number,
  size?: number,
  username?: string,
  itemId?: string,
) {
  const { token } = useAuth();

  return useQuery({
    queryKey: ["loans", page, size, username, itemId],
    queryFn: async () => {
      if (!token) {
        return undefined;
      }
      return await fetchAllLoans(token, page, size, username, itemId);
    },
    enabled: !!token,
  });
}
