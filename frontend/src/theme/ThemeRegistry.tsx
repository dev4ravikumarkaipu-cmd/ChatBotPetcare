"use client";

import * as React from "react";
import { CssBaseline, ThemeProvider, createTheme } from "@mui/material";

const theme = createTheme({
  palette: {
    mode: "light", // change to 'dark' if you prefer
    primary: {
      main: "#1976d2",
    },
    background: {
      default: "#f9fafb",
    },
  },
  typography: {
    fontFamily: "Inter, sans-serif",
  },
});

export default function ThemeRegistry({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}
