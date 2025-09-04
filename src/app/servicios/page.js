// Este componente sigue siendo un Server Component, ¡lo cual es genial para el rendimiento!
import Link from "next/link";
import { Box, Container, Typography, Button, Grid } from "@mui/material"; // Ya no importamos Card o styled aquí
import {
  ArrowBack as ArrowBackIcon,
  People as PeopleIcon,
  VerifiedUser as VerifiedUserIcon,
  School as SchoolIcon,
} from "@mui/icons-material";

import { getAllCategories } from "@/data/services";

// 1. Importamos nuestros componentes estilizados desde el nuevo archivo de cliente.
import { ServiceCard, IconContainer } from "./ServiceCards";

const iconMap = {
  "sociedad-de-valor": PeopleIcon,
  "consultorias-personalizadas": VerifiedUserIcon,
  "cursos": SchoolIcon,
};

export default function ServicesPage() {
  const categories = getAllCategories();

  const styleMap = {
    "sociedad-de-valor": { gradient: "linear-gradient(135deg, rgba(118, 75, 162, 0.3) 0%, rgba(102, 126, 234, 0.3) 100%)" },
    "consultorias-personalizadas": { gradient: "linear-gradient(135deg, rgba(102, 126, 234, 0.3) 0%, rgba(118, 75, 162, 0.3) 100%)" },
    "cursos": { gradient: "linear-gradient(135deg, rgba(118, 75, 162, 0.3) 0%, rgba(233, 102, 154, 0.3) 100%)" },
  }

  return (
    <Box sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #1a1a1a 0%, #000000 50%, #2d2d2d 100%)",
        color: 'white'
      }}
    >
      <Container maxWidth="lg" sx={{ py: { xs: 8, md: 12 } }}>
        <Box sx={{ mb: 8 }}>
          <Button
            component={Link}
            href="/"
            variant="text"
            startIcon={<ArrowBackIcon />}
            sx={{
              mb: 3, color: "rgba(255, 255, 255, 0.7)",
              "&:hover": { color: "white", backgroundColor: 'rgba(255, 255, 255, 0.08)' },
            }}
          >
            Volver a Inicio
          </Button>
          <Typography variant="h2" component="h1" sx={{
              fontWeight: "bold", mb: 2,
              background: "linear-gradient(45deg, #E185B3 30%, #A77EE8 90%)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
          }}>
            Nuestros Servicios
          </Typography>
          <Typography variant="h5" sx={{ color: "rgba(255, 255, 255, 0.7)" }}>
            Elige la modalidad que mejor se adapte a tu camino de autodescubrimiento
          </Typography>
        </Box>

        <Grid container spacing={4}>
          {categories.map((category) => {
            const IconComponent = iconMap[category.id] || PeopleIcon;
            const styles = styleMap[category.id];

            return (
              <Grid item xs={12} md={4} key={category.id}>
                <Link href={`/servicios/${category.id}`} passHref style={{ textDecoration: 'none', height: '100%', display: 'block' }}>
                  {/* 2. Usamos los componentes importados aquí. El servidor sabe cómo renderizarlos. */}
                  <ServiceCard>
                    <IconContainer className="icon-container" gradient={styles.gradient}>
                      <IconComponent
                        className="service-icon"
                        sx={{ fontSize: 32, color: "primary.light", transition: "transform 0.3s ease" }}
                      />
                    </IconContainer>
                    <Typography variant="h5" component="h3" className="service-title" sx={{
                        fontWeight: "bold", mb: 2, transition: "color 0.3s ease"
                    }}>
                      {category.name}
                    </Typography>
                    <Typography sx={{ color: "rgba(255, 255, 255, 0.7)", lineHeight: 1.6, flexGrow: 1 }}>
                      {category.description}
                    </Typography>
                    <Box className="ver-servicios-link" sx={{
                        mt: 3, display: "flex", alignItems: "center",
                        color: "primary.main", transition: "color 0.3s ease",
                    }}>
                       <Typography component="span" sx={{ fontSize: '0.875rem', fontWeight: 500 }}>
                          Ver servicios
                       </Typography>
                       <Box className="ver-servicios-dot" sx={{
                            ml: 1.5, width: 12, height: 12, borderRadius: '50%',
                            backgroundColor: 'currentColor', opacity: 0.3,
                            transition: 'all 0.3s ease'
                       }} />
                    </Box>
                  </ServiceCard>
                </Link>
              </Grid>
            );
          })}
        </Grid>
      </Container>
    </Box>
  );
};