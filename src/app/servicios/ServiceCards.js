// "use client"
// Marcamos este archivo como un Componente de Cliente.
// Aquí es seguro usar styled() porque se ejecutará en el cliente.
"use client"

import { Card, Box, styled } from "@mui/material";

// Movemos las definiciones de styled() aquí.
export const ServiceCard = styled(Card)(({ theme }) => ({
  padding: theme.spacing(4),
  backgroundColor: "rgba(255, 255, 255, 0.05)",
  backdropFilter: "blur(10px)",
  border: "1px solid rgba(255, 255, 255, 0.1)",
  transition: "all 0.4s ease-in-out",
  height: '100%',
  display: 'flex',
  flexDirection: 'column',

  "&:hover": {
    transform: "translateY(-8px) scale(1.03)",
    borderColor: theme.palette.primary.main,
    boxShadow: `0 0 25px -5px ${theme.palette.primary.main}`,
    ".icon-container": { boxShadow: `0 0 15px ${theme.palette.primary.light}`},
    ".service-icon": { transform: "scale(1.15)" },
    ".service-title": { color: theme.palette.primary.main },
    ".ver-servicios-link": { color: theme.palette.secondary.main },
    ".ver-servicios-dot": { opacity: 1, boxShadow: `0 0 10px ${theme.palette.secondary.light}` }
  },
}));

export const IconContainer = styled(Box)(({ theme, gradient }) => ({
  width: 64, height: 64, borderRadius: "12px",
  display: "flex", alignItems: "center", justifyContent: "center",
  marginBottom: theme.spacing(3), background: gradient,
  transition: "box-shadow 0.3s ease",
}));