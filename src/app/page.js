// "use client"
// Esta directiva es necesaria porque la página principal probablemente
// interactúa con componentes que usan hooks de cliente (como AnimatedHeader).
"use client"

import { Box } from "@mui/material"
import AnimatedHeader from "@/components/animatedheader"

// --- Componente principal de la página ---
// Este es el punto de entrada para la ruta principal de tu aplicación.
export default function HomePage() {
  // No se necesitan manejadores de eventos aquí, ya que los componentes hijos
  // (como AnimatedHeader) gestionan su propio estado interno.
  
  return (
    <Box
      sx={{
        minHeight: "200vh",
        // Un fondo degradado oscuro para la estética de la página.
        background: "linear-gradient(135deg, #1a1a1a 0%, #000000 50%, #2d2d2d 100%)",
      }}
    >
      {/* 
        Renderizamos el header animado.
        Ya no le pasamos ninguna prop porque su funcionalidad
        es autocontenida. 
      */}
      <AnimatedHeader />
      
      {/* Renderizamos el contenido principal de la página de aterrizaje. */}
      
      
      {/* Si necesitas un footer, puedes añadirlo aquí. Por ejemplo: <Footer /> */}
    </Box>
  )
}