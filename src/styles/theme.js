// src/styles/theme.js
import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "light", // ou "dark"
    primary: {
      main: "#1976d2", // bleu moderne
      contrastText: "#ffffff",
    },
    secondary: {
      main: "#9c27b0", // violet
      contrastText: "#ffffff",
    },
    background: {
      default: "#f5f5f5", // gris clair
      paper: "#ffffff",   // blanc pour les cards
    },
    text: {
      primary: "#333333",
      secondary: "#555555",
    },
  },
  typography: {
    fontFamily: "Roboto, Arial, sans-serif",
  },
});

export default theme;

