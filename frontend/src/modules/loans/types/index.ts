
export const LOAN_STATUSES = [
  "REQUESTED",
  "CANCELLED",
  "ACTIVE",
  "REJECTED",
  "OVERDUE",
  "RETURNED",
] as const;

export type LoanStatus = (typeof LOAN_STATUSES)[number];

export const LOAN_ITEM_TYPES = [
  "BOARDGAME",
  "BOOK",
  "MOVIE",
  "ROLGAME",
  "SERIES",
  "VIDEOGAME",
] as const;

export type LoanItemType = (typeof LOAN_ITEM_TYPES)[number];

export interface Loan {
  id: string;
  code: string;
  status: LoanStatus;
  requestDate: string;
  cancelDate: string | null;
  startDate: string | null;
  dueDate: string | null;
  returnDate: string | null;
  rejectionDate: string | null;
  userId: string;
  itemId: string;
  itemType: LoanItemType;
}

export interface LoanResponse {
  id: string;
  code: string;
  status: LoanStatus;
  requestDate: string;
  cancelDate: string | null;
  startDate: string | null;
  dueDate: string | null;
  returnDate: string | null;
  rejectionDate: string | null;
  username: string;
  itemId: string;
  itemType: LoanItemType;
}

export interface LoanCreateRequest {
  itemId: string;
  itemType: LoanItemType;
}
