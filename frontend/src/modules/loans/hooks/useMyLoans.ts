import { useAuth } from "@/modules/core/context/useAuth";
import { useQuery } from "@tanstack/react-query";
import { fetchMyLoans } from "../service/loan.service";

export function useMyLoans(
  page?: number,
  size?: number
) {
  const { token, user } = useAuth();

  return useQuery({
    queryKey: ["loans", page, size, user?.username],
    queryFn: async () => {
      if (!token || !user) {
        return undefined;
      }
      return await fetchMyLoans(token, page, size);
    },
    enabled: !!token && !!user,
  });
}
