// "use client"
// Esta directiva es de Next.js y le indica que este componente
// debe ejecutarse en el cliente (en el navegador), no en el servidor.
// Es necesario porque usamos hooks como useState y useEffect.
"use client"

// Importaciones de librerías y componentes
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Box, IconButton, styled, keyframes } from "@mui/material"
import { Menu as MenuIcon } from "@mui/icons-material"
import Image from "next/image"
import AnimatedMenu from "./animated-menu" // Asegúrate de que este componente también sea compatible con JS

// Definición de la animación 'float' usando keyframes de MUI.
// Esta animación crea un efecto suave de "flotación" para el header cuando se hace scroll.
const floatAnimation = keyframes`
  0% {
    transform: translateY(-8px) scale(0.96);
    opacity: 0.85;
  }
  60% {
    transform: translateY(-2px) scale(0.99);
    opacity: 0.95;
  }
  100% {
    transform: translateY(0) scale(1);
    opacity: 1;
  }
`

// Creación de componentes con estilos usando `styled` de MUI.
// Esto nos permite escribir CSS directamente en nuestro archivo de JavaScript.

// Contenedor principal del header, que es fijo en la parte superior.
const HeaderContainer = styled(Box)({
  position: "fixed",
  top: 0,
  left: 0,
  right: 0,
  zIndex: 50,
  transition: "all 0.5s cubic-bezier(0.4, 0, 0.2, 1)",
  padding: 0,
  marginTop: 0,
})

// Contenedor del contenido del header, que cambia de estilo con el scroll.
const HeaderContent = styled(Box)({
  transition: "all 0.5s cubic-bezier(0.4, 0, 0.2, 1), border-color 0.3s ease-out",
  transform: "translateY(0) scale(1)",
  borderWidth: "1px",
  borderStyle: "solid",
  width: "100%",
  backgroundColor: "rgb(255, 255, 255)",
  backdropFilter: "blur(4px)",
})

// Contenedor para el logo, que también se anima con el scroll.
const LogoContainer = styled(Box)({
  display: "flex",
  alignItems: "center",
  transition: "all 0.5s ease-out",
  transform: "scale(1)",
})

// Un componente espaciador que empuja el contenido de la página hacia abajo
// cuando el header se vuelve fijo, para evitar que el header cubra el contenido.
const Spacer = styled(Box)({
  transition: "all 0.5s",
  height: 0,
})

// --- Componente principal AnimatedHeader ---
// Se han eliminado las props relacionadas con el idioma.
export default function AnimatedHeader({
  logo = "/logo-zxentro.svg?height=40&width=120",
}) {
  // --- Estados del componente ---
  // Estado para saber si el usuario ha hecho scroll hacia abajo.
  const [isScrolled, setIsScrolled] = useState(false)
  // Estado para controlar si el menú principal está abierto o cerrado.
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  // Hook `useRouter` de Next.js para manejar la navegación.
  const router = useRouter()

  // --- Efectos Secundarios (useEffect) ---
  // Este efecto agrega un listener al evento 'scroll' para detectar el desplazamiento.
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY
      const shouldScroll = scrollTop > 50
      setIsScrolled(shouldScroll)
    }

    window.addEventListener("scroll", handleScroll)
    // Función de limpieza: se ejecuta cuando el componente se desmonta.
    return () => window.removeEventListener("scroll", handleScroll)
  }, []) // El array vacío [] significa que el efecto solo se ejecuta una vez.

  // --- Manejadores de eventos (Handlers) ---
  // Abre el menú principal.
  const handleMenuClick = () => {
    setIsMenuOpen(true)
  }

  // Cierra el menú principal.
  const handleMenuClose = () => {
    setIsMenuOpen(false)
  }

  // Navega a una nueva ruta.
  const handleNavigate = (route) => {
    console.log("Navigating to:", route)
    router.push(route)
  }

  // --- Renderizado del Componente (JSX) ---
  return (
    <>
      {/* El Spacer ocupa espacio en la parte superior de la página cuando se hace scroll */}
      <Spacer sx={{ height: isScrolled ? '80px' : '0' }} />

      {/* El contenedor principal del header que se anima con el scroll */}
      <HeaderContainer sx={{
        padding: isScrolled ? '12px 24px' : '0',
        marginTop: isScrolled ? '16px' : '0',
      }}>
        {/* El contenido del header que cambia su apariencia */}
        <HeaderContent sx={{
          animation: isScrolled ? `${floatAnimation} 0.5s cubic-bezier(0.4, 0, 0.2, 1)` : 'none',
          borderColor: isScrolled ? 'rgba(255,255,255,0.2)' : 'transparent',
          // Estilos condicionales basados en si se ha hecho scroll o no
          ...(isScrolled ? {
            margin: '0 auto',
            maxWidth: '1152px',
            borderRadius: '16px',
            backgroundColor: 'rgba(255,255,255,0.1)',
            backdropFilter: 'blur(12px)',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)'
          } : {
            width: '100%',
            backgroundColor: 'rgba(0,0,0,0.9)',
            backdropFilter: 'blur(4px)'
          })
        }}>
          <Box
            component="nav"
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              px: 3,
              py: 2,
            }}
          >
            {/* Logo */}
            <LogoContainer sx={{
              transform: isScrolled ? 'scale(0.9)' : 'scale(1)'
            }}>
              <Image
                src={"/logo-zxentro.svg"}
                alt="Logo"
                width={120}
                height={40}
                style={{
                  height: "40px",
                  width: "auto",
                  filter: "brightness(0) invert(1)",
                }}
              />
            </LogoContainer>

            {/* Controles del lado derecho (solo el botón de menú) */}
            <Box sx={{ display: "flex", alignItems: "center" }}>
              {/* Botón del Menú principal */}
              <IconButton
                onClick={handleMenuClick}
                sx={{
                  color: "white",
                  transition: "all 0.3s",
                  "&:hover": {
                    backgroundColor: isScrolled ? "rgba(255,255,255,0.2)" : "rgba(255,255,255,0.1)",
                    transform: "scale(1.1)",
                  },
                }}
              >
                <MenuIcon />
              </IconButton>
            </Box>
          </Box>
        </HeaderContent>
      </HeaderContainer>

      {/* El componente del menú animado que se muestra al hacer clic en el botón */}
      <AnimatedMenu isOpen={isMenuOpen} onClose={handleMenuClose} onNavigate={handleNavigate} />
    </>
  )
}