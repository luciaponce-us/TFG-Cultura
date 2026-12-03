import { useQuery } from "@tanstack/react-query";

import { getUserByUsername } from "../service/user.service";

import type { User } from "../types";
import { useAuth } from "@/modules/core/context/useAuth";

export function useUser(username: string | undefined) {
  const { token } = useAuth();
  return useQuery<User>({
    queryKey: ["user", username],
    queryFn: async () => {
      return getUserByUsername(token!, username!);
    },
    enabled: !!token && !!username,
  });
}
