import React, { useState } from "react";
import {
  Box,
  Button,
  Container,
  TextField,
  Typography,
  InputAdornment,
  IconButton,
} from "@mui/material";
import { Link } from "react-router-dom";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import backgroundImage from "../assets/event-background.jpeg";

export default function Auth() {
  const [isActive, setIsActive] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleToggle = (active) => {
    setIsActive(active);
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        width: "100%",
        backgroundImage: `url(${backgroundImage}), linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5))`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundBlendMode: "overlay",
        backdropFilter: "blur(5px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Container
        id="container"
        sx={{
          backgroundColor: "#fff",
          borderRadius: "30px",
          boxShadow: "0 5px 15px rgba(0, 0, 0, 0.35)",
          position: "relative",
          overflow: "hidden",
          width: { xs: "90%", sm: "900px" },
          maxWidth: "100%",
          minHeight: "600px",
          "&.active": {
            "& .sign-in": { transform: "translateX(100%)" },
            "& .sign-up": { transform: "translateX(100%)", opacity: 1, zIndex: 5 },
            "& .toggle-container": {
              transform: "translateX(-100%)",
              borderRadius: "0 150px 100px 0",
            },
            "& .toggle": { transform: "translateX(50%)" },
            "& .toggle-left": { transform: "translateX(0)" },
            "& .toggle-right": { transform: "translateX(200%)" },
          },
        }}
        className={isActive ? "active" : ""}
      >
       <Box
  className="form-container sign-up"
  sx={{
    position: "absolute",
    top: 0,
    height: "100%",
    width: "50%",
    transition: "all 0.6s ease-in-out",
    left: 0,
    opacity: isActive ? 1 : 0,
    zIndex: isActive ? 5 : 1,
    p: 4,
    display: isActive ? "block" : "none", // Ajoute cette ligne
    "& form": {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      height: "100%",
      gap: 2.5,
    },
  }}
>
  {/* ...formulaire sign up... */}

        
          <form>
            <Typography variant="h5" sx={{ fontWeight: 700, mb: 1, color: "#6a0dad" }}>
              Créez votre compte
            </Typography>
            <Typography variant="body2" sx={{ mb: 2, color: "#666", textAlign: "center" }}>
              Rejoignez la communauté Evenia et accédez à vos événements
            </Typography>
            <TextField label="Nom complet" variant="outlined" fullWidth />
            <TextField label="Email" variant="outlined" fullWidth />
            <TextField
              label="Mot de passe"
              type={showPassword ? "text" : "password"}
              variant="outlined"
              fullWidth
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />
            <Button
              fullWidth
              sx={{
                background: "linear-gradient(90deg, #6a0dad, #8e24aa)",
                color: "#fff",
                py: 1.5,
                borderRadius: "10px",
                fontWeight: 600,
                "&:hover": {
                  transform: "scale(1.05)",
                  boxShadow: "0px 4px 20px rgba(106, 13, 173, 0.5)",
                },
              }}
              onClick={() => handleToggle(true)}
            >
              S'inscrire
            </Button>
          </form>
        </Box>

        {/* Formulaire Sign In */}
       <Box
  className="form-container sign-in"
  sx={{
    position: "absolute",
    top: 0,
    height: "100%",
    width: "50%",
    transition: "all 0.6s ease-in-out",
    left: 0,
    zIndex: 2,
    p: 4,
    display: !isActive ? "block" : "none", // Ajoute cette ligne
    "& form": {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      height: "100%",
      gap: 2.5,
    },
  }}
>
  {/* ...formulaire sign in... */}

          <form>
            <Typography variant="h5" sx={{ fontWeight: 700, mb: 1, color: "#6a0dad" }}>
              Bienvenue sur Evenia
            </Typography>
            <Typography variant="body2" sx={{ mb: 2, color: "#666", textAlign: "center" }}>
              Connectez-vous pour accéder à votre compte
            </Typography>
            <TextField label="Email" variant="outlined" fullWidth />
            <TextField
              label="Mot de passe"
              type={showPassword ? "text" : "password"}
              variant="outlined"
              fullWidth
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />
            <Typography sx={{ fontSize: "14px", mb: 1.5 }}>
              <Link to="/forgot-password" style={{ color: "#6a0dad" }}>
                Mot de passe oublié ?
              </Link>
            </Typography>
            <Button
              fullWidth
              sx={{
                background: "linear-gradient(90deg, #6a0dad, #8e24aa)",
                color: "#fff",
                py: 1.5,
                borderRadius: "10px",
                fontWeight: 600,
                "&:hover": {
                  transform: "scale(1.05)",
                  boxShadow: "0px 4px 20px rgba(106, 13, 173, 0.5)",
                },
              }}
              onClick={() => handleToggle(false)}
            >
              Se connecter
            </Button>
          </form>
        </Box>

        {/* Panneau de bascule */}
        <Box
          className="toggle-container"
          sx={{
            position: "absolute",
            top: 0,
            left: "50%",
            width: "50%",
            height: "100%",
            overflow: "hidden",
            transition: "all 0.6s ease-in-out",
            borderRadius: "150px 0 0 100px",
            zIndex: 1000,
            "& .toggle": {
              background: "linear-gradient(to right, #6a0dad, #8e24aa)",
              height: "100%",
              color: "#fff",
              position: "relative",
              left: "-100%",
              width: "200%",
              transform: "translateX(0)",
              transition: "all 0.6s ease-in-out",
              "&.active": { transform: "translateX(50%)" },
            },
            "& .toggle-panel": {
              position: "absolute",
              width: "50%",
              height: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexDirection: "column",
              padding: "20px",
              textAlign: "center",
              top: 0,
              transition: "all 0.6s ease-in-out",
            },
            "& .toggle-left": {
              transform: "translateX(-200%)",
              "&.active": { transform: "translateX(0)" },
            },
            "& .toggle-right": {
              right: 0,
              transform: "translateX(0)",
              "&.active": { transform: "translateX(200%)" },
            },
          }}
        >
          <Box className={`toggle ${isActive ? "active" : ""}`}>
            <Box className="toggle-panel toggle-left">
              <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>
                Déjà membre ?
              </Typography>
              <Typography variant="body2" sx={{ mb: 3, maxWidth: "250px", color: "#eee" }}>
                Connectez-vous et continuez vos réservations
              </Typography>
              <Button
                onClick={() => handleToggle(false)}
                sx={{
                  backgroundColor: "transparent",
                  border: "1px solid #fff",
                  color: "#fff",
                  px: 4,
                  borderRadius: "10px",
                  "&:hover": { backgroundColor: "rgba(255,255,255,0.2)" },
                }}
              >
                Se connecter
              </Button>
            </Box>
            <Box className="toggle-panel toggle-right">
              <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>
                Nouveau ici ?
              </Typography>
              <Typography variant="body2" sx={{ mb: 3, maxWidth: "250px", color: "#eee" }}>
                Créez un compte et rejoignez la communauté Evenia
              </Typography>
              <Button
                onClick={() => handleToggle(true)}
                sx={{
                  backgroundColor: "transparent",
                  border: "1px solid #fff",
                  color: "#fff",
                  px: 4,
                  borderRadius: "10px",
                  "&:hover": { backgroundColor: "rgba(255,255,255,0.2)" },
                }}
              >
                S'inscrire
              </Button>
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
