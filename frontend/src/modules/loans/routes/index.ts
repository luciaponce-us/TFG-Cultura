import { API_BASE_URL, FRONTEND_URL } from "@/modules/core/utils/utils";

export const LOAN_ROUTES = {
    BASE: `${API_BASE_URL}/api/loans`,
    BY_CODE: (code: string) => `${API_BASE_URL}/api/loans/${code}`,
    MY_LOANS: `${API_BASE_URL}/api/loans/my-loans`,
    UPDATE_STATUS: (code: string) => `${API_BASE_URL}/api/loans/${code}/status`,
}

export const LOAN_QR_URL = (loanCode: string) => FRONTEND_URL + `/prestamos/${loanCode}`;