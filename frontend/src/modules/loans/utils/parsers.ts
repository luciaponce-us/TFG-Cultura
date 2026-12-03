import type { ItemType } from "@/modules/catalog/types";
import type { LoanItemType } from "../types";

export function toItemType(loanItemType: LoanItemType): ItemType {
  switch (loanItemType) {
    case "BOARDGAME":
      return "BOARD_GAME";
    case "BOOK":
      return "BOOK";
    case "MOVIE":
      return "MOVIE";
    case "ROLGAME":
      return "ROL_GAME";
    case "SERIES":
      return "SERIES";
    case "VIDEOGAME":
      return "VIDEO_GAME";
  }
}
