import type { ComponentType } from "react";
import {
  IconBooks,
  IconChess,
  IconDeviceGamepad2,
  IconDeviceTv,
  IconDice6,
  IconMovie,
} from "@tabler/icons-react";
import { SocialLink } from "@/modules/core/components";
import type { LoanItemType } from "../types";

const ITEM_TYPE_LINKS: Record<
  LoanItemType,
  { label: string; href: string; icon: ComponentType<{ size?: number }> }
> = {
  BOARDGAME: {
    label: "Juego de mesa",
    href: "/catalogo/juegos-de-mesa",
    icon: IconChess,
  },
  BOOK: { label: "Libro", href: "/catalogo/libros", icon: IconBooks },
  MOVIE: { label: "Película", href: "/catalogo/peliculas", icon: IconMovie },
  ROLGAME: { label: "Juego de rol", href: "/catalogo/rol", icon: IconDice6 },
  SERIES: { label: "Serie", href: "/catalogo/series", icon: IconDeviceTv },
  VIDEOGAME: {
    label: "Videojuego",
    href: "/catalogo/videojuegos",
    icon: IconDeviceGamepad2,
  },
};

export function ItemTypeLink({ itemType }: { itemType: LoanItemType }) {
  return (
    <SocialLink
      {...ITEM_TYPE_LINKS[itemType]}
      isExternal={false}
      fontSize="sm"
    />
  );
}
