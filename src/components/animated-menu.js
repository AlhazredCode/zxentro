// "use client"
// Esta directiva es de Next.js y le indica que este componente
// debe ejecutarse en el cliente (en el navegador), no en el servidor.
// Es necesario porque usamos hooks como useState y el DOM.
"use client"

import React from "react"
import { Box, IconButton, styled, keyframes, Typography } from "@mui/material"
import {
  Home as HomeIcon,
  Work as PortfolioIcon,
  Business as ServicesIcon,
  Close as CloseIcon,
} from "@mui/icons-material"

// --- Definición de Animaciones ---
// Animación para que el menú aparezca desde abajo.
const slideUpAnimation = keyframes`
  0% {
    transform: translateY(100%);
    opacity: 0;
  }
  100% {
    transform: translateY(0);
    opacity: 1;
  }
`

// Animación para que el menú desaparezca hacia abajo.
const slideDownAnimation = keyframes`
  0% {
    transform: translateY(0);
    opacity: 1;
  }
  100% {
    transform: translateY(100%);
    opacity: 0;
  }
`

// --- Componentes con Estilos (Styled Components) ---
// El fondo oscuro y desenfocado que cubre toda la pantalla.
const MenuOverlay = styled(Box)({
  position: "fixed",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: "rgba(0, 0, 0, 0.5)",
  backdropFilter: "blur(4px)",
  zIndex: 60,
  display: "none", // Se controla con la prop `isOpen`
  alignItems: "flex-end",
  justifyContent: "center",
  padding: "0 24px 40px 24px",
})

// El contenedor principal del menú que contiene los botones.
const MenuContainer = styled(Box)({
  backgroundColor: "rgba(255, 255, 255, 0.1)",
  backdropFilter: "blur(12px)",
  borderRadius: "16px",
  border: "1px solid rgba(255, 255, 255, 0.2)",
  boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
  padding: "24px",
  maxWidth: "400px",
  width: "100%",
  animation: "none", // La animación se aplica dinámicamente con `sx`
})

// Estilo para cada uno de los botones de navegación del menú.
const MenuButton = styled(Box)({
  display: "flex",
  zIndex: 61,
  alignItems: "center",
  width: "100%",
  padding: "16px 20px",
  backgroundColor: "rgba(255, 255, 255, 0.05)",
  border: "1px solid rgba(255, 255, 255, 0.1)",
  borderRadius: "12px",
  marginBottom: "12px",
  cursor: "pointer",
  transition: "all 0.3s ease",
  "&:hover": {
    backgroundColor: "rgba(255, 255, 255, 0.15)",
    borderColor: "rgba(255, 255, 255, 0.3)",
    transform: "translateY(-2px)",
  },
  "&:last-of-type": {
    marginBottom: 0,
  },
})

// Estilo para el botón de cerrar.
const CloseButton = styled(IconButton)({
  backgroundColor: "rgba(255, 255, 255, 0.1)",
  border: "1px solid rgba(255, 255, 255, 0.2)",
  color: "white",
  width: "56px",
  height: "56px",
  marginTop: "20px",
  "&:hover": {
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    borderColor: "rgba(255, 255, 255, 0.4)",
    transform: "scale(1.1)",
  },
})

// --- Datos del Menú ---
// Un array de objetos que define cada elemento del menú para poder iterarlo fácilmente.
const menuItems = [
  { label: "Inicio", icon: HomeIcon, route: "/" },
  { label: "Blog", icon: PortfolioIcon, route: "/portfolio" },
  { label: "Servicios", icon: ServicesIcon, route: "/servicios" },
]


// --- Componente principal AnimatedMenu ---
// Recibe 3 props:
// - isOpen: un booleano que indica si el menú debe estar visible.
// - onClose: una función para llamar cuando el menú debe cerrarse.
// - onNavigate: una función para navegar a una ruta específica.
export default function AnimatedMenu({ isOpen, onClose, onNavigate }) {
  // Estado local para gestionar la animación de cierre.
  // Esto nos permite reproducir la animación de "salida" antes de que el componente se desmonte.
  const [isClosing, setIsClosing] = React.useState(false)

  // --- Manejadores de Eventos ---
  // Inicia el proceso de cierre del menú.
  const handleClose = () => {
    setIsClosing(true) // Activa la animación de cierre.
    // Espera a que la animación termine (300ms) antes de llamar a la función `onClose` del padre.
    setTimeout(() => {
      setIsClosing(false) // Resetea el estado.
      onClose() // Llama a la función del componente padre para que actualice `isOpen` a `false`.
    }, 300)
  }

  // Se ejecuta al hacer clic en un elemento del menú.
  const handleMenuItemClick = (route) => {
    onNavigate(route) // Llama a la función de navegación.
    handleClose()   // Cierra el menú.
  }

  // Cierra el menú si se hace clic en el fondo (overlay), pero no en el contenido del menú.
  const handleOverlayClick = (e) => {
    // `e.target` es el elemento que recibió el clic.
    // `e.currentTarget` es el elemento que tiene el listener (el MenuOverlay).
    // Si son el mismo, significa que se hizo clic directamente en el fondo.
    if (e.target === e.currentTarget) {
      handleClose()
    }
  }

  // Si el menú no está abierto y no está en proceso de cerrarse, no renderizamos nada.
  if (!isOpen && !isClosing) return null

  // --- Renderizado del Componente (JSX) ---
  return (
    <MenuOverlay
      onClick={handleOverlayClick}
      sx={{
        // Mostramos el overlay solo si el menú está abierto o en proceso de cierre.
        display: (isOpen || isClosing) ? "flex" : "none",
      }}
    >
      <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
        <MenuContainer
          sx={{
            // Aplicamos la animación correspondiente según el estado.
            animation: isClosing
              ? `${slideDownAnimation} 0.3s ease-in-out forwards` // Animación de salida
              : isOpen
                ? `${slideUpAnimation} 0.4s cubic-bezier(0.4, 0, 0.2, 1) forwards` // Animación de entrada
                : "none"
          }}
        >
          {/* Mapeamos el array `menuItems` para crear los botones dinámicamente */}
          {menuItems.map((item) => {
            const IconComponent = item.icon
            return (
              <MenuButton key={item.route} onClick={() => handleMenuItemClick(item.route)}>
                <IconComponent
                  sx={{
                    color: "white",
                    marginRight: "16px",
                    fontSize: "24px",
                  }}
                />
                <Typography
                  variant="h6"
                  sx={{
                    color: "white",
                    fontWeight: 500,
                    fontSize: "18px",
                  }}
                >
                  {item.label}
                </Typography>
              </MenuButton>
            )
          })}
        </MenuContainer>

        {/* Botón para cerrar el menú */}
        <CloseButton onClick={handleClose}>
          <CloseIcon sx={{ fontSize: "24px" }} />
        </CloseButton>
      </Box>
    </MenuOverlay>
  )
}