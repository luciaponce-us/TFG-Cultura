import type { LoanItemType } from "@/modules/loans/types";
import { useBook, useBoardGame, useMovie, useRolGame,useSerie, useVideogame } from "./";

export function useItem(itemId: string | undefined, itemType: LoanItemType | undefined) {
    const book = useBook(itemType === "BOOK" ? itemId : undefined);
    const boardGame = useBoardGame(itemType === "BOARDGAME" ? itemId : undefined);
    const movie = useMovie(itemType === "MOVIE" ? itemId : undefined);
    const rolGame = useRolGame(itemType === "ROLGAME" ? itemId : undefined);
    const serie = useSerie(itemType === "SERIES" ? itemId : undefined);
    const videogame = useVideogame(itemType === "VIDEOGAME" ? itemId : undefined);
    if (!itemId || !itemType) {
        return {
            data: undefined,
            isLoading: false,
            isError: false,
        };
    }
    switch (itemType) {
        case "BOOK":
            return book;
        case "BOARDGAME":
            return boardGame;
        case "MOVIE":
            return movie;
        case "ROLGAME":
            return rolGame;
        case "SERIES":
            return serie;
        case "VIDEOGAME":
            return videogame;
    }
}