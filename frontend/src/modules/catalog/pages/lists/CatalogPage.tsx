import { CustomGridItem } from "@/modules/core/components";
import { gridIconStyle, gridStyles, mainContainerStyles } from "@/styles/styles";
import { Flex, Grid, Heading } from "@chakra-ui/react";
import {
  IconBook,
  IconBooks,
  IconChess,
  IconDeviceGamepad2,
  IconDeviceTv,
  IconDice5,
  IconMovie,
} from "@tabler/icons-react";


export function CatalogPage() {

  const catalogItems = [
    {
      icon: <IconBooks style={gridIconStyle} />,
      label: "Libros",
      path: "/catalogo/libros",
    },
    {
      icon: <IconBook style={gridIconStyle} />,
      label: "Mangas y Cómics",
      path: "/catalogo/mangas-y-comics",
    },
    {
      icon: <IconMovie style={gridIconStyle} />,
      label: "Películas",
      path: "/catalogo/peliculas",
    },
    {
      icon: <IconDeviceTv style={gridIconStyle} />,
      label: "Series",
      path: "/catalogo/series",
    },
    {
      icon: <IconChess style={gridIconStyle} />,
      label: "Juegos de Mesa",
      path: "/catalogo/juegos-de-mesa",
    },
    {
      icon: <IconDice5 style={gridIconStyle} />,
      label: "Rol",
      path: "/catalogo/rol",
    },
    {
      icon: <IconDeviceGamepad2 style={gridIconStyle} />,
      label: "Videojuegos",
      path: "/catalogo/videojuegos",
    },
  ];

  return (
    <Flex
      {...mainContainerStyles}
      maxW="1000px"
    >
      <Heading as="h1" textAlign="center">
        Catálogo
      </Heading>
      <Grid {...gridStyles}>
        {catalogItems.map((item, index) => (
          <CustomGridItem
          gridItem={item}
          index={index}
          itemCount={catalogItems.length}
          />
        ))}
      </Grid>
    </Flex>
  );
}
