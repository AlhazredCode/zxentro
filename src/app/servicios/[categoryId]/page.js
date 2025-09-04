// Este Server Component ahora usa el nuevo módulo de datos para leer del JSON.
import { Container, Button, Box } from "@mui/material";
import Link from "next/link";
import { ArrowBack as ArrowBackIcon } from "@mui/icons-material";
import { notFound } from "next/navigation";

// Importamos las nuevas funciones y el componente de cliente
import { getCategoryById } from "@/data/services"; // <- Cambio clave aquí
import ServiceDisplay from "./ServiceDisplay";

// La función generateMetadata se actualiza para usar la nueva fuente de datos.
export async function generateMetadata({ params }) {
  const category = getCategoryById(params.categoryId);
  if (!category) {
    return { title: 'Categoría no encontrada' };
  }
  return {
    title: `${category.name} | Utopia Servicios`,
    description: category.description,
  };
}

export default function ServiceCategoryPage({ params }) {
  const { categoryId } = params;
  
  // 1. Obtención de datos desde el JSON en el servidor
  const category = getCategoryById(categoryId);

  // 2. Si la categoría no existe, muestra la página 404.
  if (!category) {
    notFound();
  }

  const services = category.services || [];

  // La renderización sigue siendo la misma. Pasamos los datos al componente hijo.
  return (
    <Box sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #1a1a1a 0%, #000000 50%, #2d2d2d 100%)",
        color: 'white',
        py: { xs: 8, md: 10 }
    }}>
      <Container maxWidth="xl">
        <Box sx={{ mb: 4 }}>
          <Button
            component={Link}
            href="/servicios"
            variant="text"
            startIcon={<ArrowBackIcon />}
            sx={{
              color: "rgba(255, 255, 255, 0.7)",
              "&:hover": { color: "white", backgroundColor: 'rgba(255, 255, 255, 0.08)' },
            }}
          >
            Volver a Servicios
          </Button>
        </Box>

        {/* 3. Renderizamos el Client Component pasándole los datos del JSON */}
        <ServiceDisplay category={category} services={services} />
      </Container>
    </Box>
  );
}