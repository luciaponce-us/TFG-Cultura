import {
  fetchWithTimeout,
  handleResponse,
  authHeaders,
  jsonHeaders,
  removeEmptyFields,
} from "@/modules/core/utils/utils";
import type { LoanCreateRequest, LoanResponse, LoanStatus } from "../types";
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

export async function fetchLoanByCode(
  token: string,
  loanCode: string,
): Promise<LoanResponse> {
  const res = await fetchWithTimeout(LOAN_ROUTES.BY_CODE(loanCode), {
    method: "GET",
    headers: authHeaders(token),
  });

  return handleResponse<LoanResponse>(res);
}

export async function updateLoanStatus(
  token: string,
  loanCode: string,
  newStatus: LoanStatus,
): Promise<LoanResponse> {
  const res = await fetchWithTimeout(LOAN_ROUTES.UPDATE_STATUS(loanCode), {
    method: "PUT",
    headers: { ...authHeaders(token), ...jsonHeaders },
    body: JSON.stringify(newStatus),
  });
  return handleResponse<LoanResponse>(res);
}
