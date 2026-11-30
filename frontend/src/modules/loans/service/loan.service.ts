import {
  fetchWithTimeout,
  handleResponse,
  authHeaders,
  jsonHeaders,
  removeEmptyFields,
} from "@/modules/core/utils/utils";
import type { LoanCreateRequest, LoanResponse } from "../types";
import { LOAN_ROUTES } from "../routes";

export async function createLoan(
  token: string,
  request: LoanCreateRequest,
): Promise<LoanResponse> {
  const res = await fetchWithTimeout(LOAN_ROUTES.BASE, {
    method: "POST",
    headers: { ...authHeaders(token), ...jsonHeaders },
    body: JSON.stringify(removeEmptyFields(request)),
  });

  return handleResponse<LoanResponse>(res);
}
