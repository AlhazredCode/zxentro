// "use client"
"use client"

import { useState, useEffect } from "react";
import { Grid, Card, Typography, Box, Button, styled } from "@mui/material";
import { WhatsApp as WhatsAppIcon, Info as InfoIcon } from "@mui/icons-material";

const ServiceButton = styled('button')(({ theme, selected }) => ({
  width: '100%',
  textAlign: 'left',
  padding: theme.spacing(2),
  borderRadius: theme.shape.borderRadius,
  border: '2px solid',
  cursor: 'pointer',
  transition: 'all 0.3s ease',
  backgroundColor: 'transparent',
  borderColor: selected ? theme.palette.primary.main : 'rgba(255, 255, 255, 0.2)',
  ...(selected && {
    backgroundColor: 'rgba(118, 75, 162, 0.1)',
    boxShadow: `0 0 15px -2px ${theme.palette.primary.light}`,
  }),
  '&:hover': {
    borderColor: theme.palette.primary.light,
    backgroundColor: 'rgba(118, 75, 162, 0.05)',
  }
}));

export default function ServiceDisplay({ category, services }) {
  const [selectedService, setSelectedService] = useState(null);

  useEffect(() => {
    if (services && services.length > 0) {
      setSelectedService(services[0]);
    }
  }, [services]);

  if (!services || services.length === 0) {
    return <Typography>No hay servicios disponibles en esta categoría.</Typography>;
  }

  return (
    <Grid container spacing={4}>
      <Grid item xs={12} lg={4}>
        <Box sx={{ position: 'sticky', top: 100 }}>
          <Card sx={{ p: 3, mb: 3, backgroundColor: 'rgba(0,0,0,0.2)', backdropFilter: 'blur(10px)' }}>
            <Typography variant="h4" component="h1" sx={{
              fontWeight: 'bold', mb: 2,
              background: "linear-gradient(45deg, #E185B3 30%, #A77EE8 90%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}>
              {category.name}
            </Typography>
            <Typography sx={{ color: "rgba(255, 255, 255, 0.7)" }}>
              {category.description}
            </Typography>
          </Card>

          <Card sx={{ p: 3, backgroundColor: 'rgba(0,0,0,0.2)', backdropFilter: 'blur(10px)' }}>
            <Typography variant="h6" sx={{ mb: 2, fontWeight: 'semibold' }}>
              Servicios Disponibles
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              {services.map((service) => (
                <ServiceButton
                  key={service.id}
                  selected={selectedService?.id === service.id}
                  onClick={() => setSelectedService(service)}
                >
                  <Typography sx={{ fontWeight: 'medium', color: selectedService?.id === service.id ? 'primary.light' : 'white' }}>
                    {service.title}
                  </Typography>
                </ServiceButton>
              ))}
            </Box>
          </Card>
        </Box>
      </Grid>

      <Grid item xs={12} lg={8}>
        {selectedService && (
          <Card sx={{ p: 4, backgroundColor: 'rgba(0,0,0,0.2)', backdropFilter: 'blur(10px)', transition: 'box-shadow 0.3s', '&:hover': { boxShadow: '0 0 30px -10px #A77EE8' } }}>
            <Box sx={{
              aspectRatio: '16 / 9',
              background: 'linear-gradient(135deg, rgba(118, 75, 162, 0.3) 0%, rgba(102, 126, 234, 0.3) 100%)',
              borderRadius: 2, mb: 3, display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>
              <Typography sx={{ fontSize: '4rem', opacity: 0.3 }}>✨</Typography>
            </Box>
            
            <Typography variant="h4" component="h2" sx={{ fontWeight: 'bold', mb: 2 }}>
              {selectedService.title}
            </Typography>
            <Typography sx={{ fontSize: '1.1rem', color: "rgba(255, 255, 255, 0.8)", lineHeight: 1.7, mb: 4 }}>
              {selectedService.description}
            </Typography>
            
            <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 2 }}>
              <Button fullWidth variant="contained" startIcon={<WhatsAppIcon />} size="large" sx={{ py: 1.5 }}>
                Consultar por WhatsApp
              </Button>
              <Button fullWidth variant="outlined" startIcon={<InfoIcon />} size="large" sx={{ py: 1.5 }}>
                Más Información
              </Button>
            </Box>
          </Card>
        )}
      </Grid>
    </Grid>
  );
}