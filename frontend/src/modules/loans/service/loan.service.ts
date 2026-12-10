import {
  fetchWithTimeout,
  handleResponse,
  authHeaders,
  jsonHeaders,
  removeEmptyFields,
} from "@/modules/core/utils/utils";
import type { LoanCreateRequest, LoanResponse, LoanStatus } from "../types";
import { LOAN_ROUTES } from "../routes";
import type { Paginated } from "@/modules/core/types";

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

export async function fetchAllLoans(
  token: string,
  page?: number,
  size?: number,
  username?: string,
  itemId?: string,
): Promise<Paginated<LoanResponse>> {
  const pageParam = page ? `page=${page}` : "";
  const sizeParam = size ? `size=${size}` : "";
  const usernameParam = username ? `username=${username}` : "";
  const itemIdParam = itemId ? `itemId=${itemId}` : "";

  const queryParams = [pageParam, sizeParam, usernameParam, itemIdParam]
    .filter((param) => param !== "")
    .join("&");
  const res = await fetchWithTimeout(LOAN_ROUTES.BASE + `?${queryParams}`, {
    method: "GET",
    headers: { ...authHeaders(token), ...jsonHeaders },
  });

  return handleResponse<Paginated<LoanResponse>>(res);
}

export async function fetchMyLoans(
  token: string,
  page?: number,
  size?: number,
): Promise<Paginated<LoanResponse>> {
  const pageParam = page ? `page=${page}` : "";
  const sizeParam = size ? `size=${size}` : "";

  const queryParams = [pageParam, sizeParam]
    .filter((param) => param !== "")
    .join("&");
  const res = await fetchWithTimeout(LOAN_ROUTES.MY_LOANS + `?${queryParams}`, {
    method: "GET",
    headers: { ...authHeaders(token), ...jsonHeaders },
  });

  return handleResponse<Paginated<LoanResponse>>(res);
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

export async function deleteLoan(
  token: string,
  loanCode: string,
): Promise<void> {
  const res = await fetchWithTimeout(LOAN_ROUTES.BY_CODE(loanCode), {
    method: "DELETE",
    headers: authHeaders(token),
  });

  return handleResponse<void>(res);
}
