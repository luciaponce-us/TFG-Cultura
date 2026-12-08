import { Flex, Grid, Heading } from "@chakra-ui/react";
import { CustomGridItem, toaster } from "../components";
import {
  IconUsers,
  IconBox,
  IconAlertTriangle,
  IconStar,
  IconChartPie4,
  IconFolders,
} from "@tabler/icons-react";
import { gridIconStyle, gridStyles, mainContainerStyles } from "@/styles/styles";

export default function AdminPanelPage() {
  const adminLinks = [
    {
      icon: <IconUsers style={gridIconStyle} />,
      label: "Usuarios",
      path: "/admin/usuarios",
    },
    {
      icon: <IconBox style={gridIconStyle} />,
      label: "Préstamos",
      path: "/admin/prestamos",
    },
    {
      icon: <IconAlertTriangle style={gridIconStyle}  />,
      label: "Incidencias",
      onClick: () =>
        toaster.create({
          title: "Incidencias",
          description: "Funcionalidad en desarrollo",
        }),
    },
    {
      icon: <IconFolders style={gridIconStyle} />,
      label: "Sagas",
      path: "/admin/sagas",
    },
    {
      icon: <IconStar style={gridIconStyle} />,
      label: "Categorías",
      path: "/admin/categorias",
    },
    {
      icon: <IconChartPie4 style={gridIconStyle} />,
      label: "Secciones",
      path: "/admin/secciones",
    },
  ];

  return (
    <Flex
      {...mainContainerStyles}
      maxW="1000px"
    >
      <Heading as="h1" textAlign="center">
        Panel de administración
      </Heading>
      <Grid {...gridStyles}>
        {adminLinks.map((link, index) => (
          <CustomGridItem
            key={link.label}
            gridItem={link}
            index={index}
            itemCount={adminLinks.length}
          />
        ))}
      </Grid>
    </Flex>
  );
}
