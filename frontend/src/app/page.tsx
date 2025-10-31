"use client";

import React, { useState } from "react";
import ChatWindow from "../components/ChatWindow";
import PetProfileForm from "../components/PetProfileForm";
import RemindersPanel from "../components/RemindersPanel";
import CloseIcon from "@mui/icons-material/Close";
import {
  Box,
  IconButton,
  Drawer,
  AppBar,
  Toolbar,
  Typography,
  Button,
  useMediaQuery,
  useTheme,
  Stack,
} from "@mui/material";
import PetsIcon from "@mui/icons-material/Pets";
import NotificationsActiveIcon from "@mui/icons-material/NotificationsActive";
import MenuIcon from "@mui/icons-material/Menu";

export default function Home() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerType, setDrawerType] = useState<"pet" | "reminders" | null>(
    null
  );

  const handleOpen = (type: "pet" | "reminders") => {
    setDrawerType(type);
    setDrawerOpen(true);
  };

  const handleClose = () => {
    setDrawerOpen(false);
    setDrawerType(null);
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        
        color: "#f8fafc",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* 🔝 Top App Bar */}
      <AppBar
        position="static"
        sx={{
          backdropFilter: "blur(10px)",
          boxShadow: "0 0 10px rgba(0,0,0,0.4)",
        }}
      >
        <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
          <Stack direction="row" alignItems="center" spacing={1}>
            <MenuIcon sx={{ display: { md: "none" } }} />
            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              🐾 PetCare Assistant
            </Typography>
          </Stack>

          {/* Desktop buttons */}
          {!isMobile && (
            <Stack direction="row" spacing={2}>
              <Button
                variant="outlined"
                color="inherit"
                startIcon={<PetsIcon />}
                onClick={() => handleOpen("pet")}
              >
                Create Pet
              </Button>
              <Button
                variant="outlined"
                color="warning"
                startIcon={<NotificationsActiveIcon />}
                onClick={() => handleOpen("reminders")}
              >
                Reminders
              </Button>
            </Stack>
          )}

          {/* Mobile icons */}
          {isMobile && (
            <Stack direction="row" spacing={1}>
              <IconButton
                color="success"
                onClick={() => handleOpen("pet")}
                size="large"
              >
                <PetsIcon />
              </IconButton>
              <IconButton
                color="warning"
                onClick={() => handleOpen("reminders")}
                size="large"
              >
                <NotificationsActiveIcon />
              </IconButton>
            </Stack>
          )}
        </Toolbar>
      </AppBar>

      {/* 💬 Chat Window (Full Page) */}
      <Box
        sx={{
          flex: 1,
          p: { xs: 1, sm: 3 },
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Box
          sx={{
            width: "100%",
            maxWidth: "100%",
            height: { xs: "100%", md: "80vh" },
            bgcolor: "rgba(30, 41, 59, 0.85)",
            borderRadius: 3,

            overflow: "hidden",
            border: "1px solid rgba(148, 163, 184, 0.2)",
            transition: "all 0.3s ease",
          }}
        >
          <ChatWindow />
        </Box>
      </Box>

      {/* 📋 Responsive Drawer for Pet / Reminders */}
      <Drawer
        anchor={isMobile ? "bottom" : "right"}
        open={drawerOpen}
        onClose={handleClose}
        PaperProps={{
          sx: {
            width: { xs: "100%", sm: 400 },
            height: { xs: "80%", sm: "auto" },
            color: "#f8fafc",
            p: 3,
            backdropFilter: "blur(12px)",
            boxShadow: "0 8px 20px rgba(0,0,0,0.4)",
            borderTopLeftRadius: { xs: 20, sm: 0 },
            borderTopRightRadius: { xs: 20, sm: 0 },
          },
        }}
      >

{drawerType === "pet" && (
  <>
    {/* Header with close button */}
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        mb: 1,
        
      }}
    >
      <Typography variant="h5" color="success.light">
        🐕 Create Pet Profile
      </Typography>

      <IconButton
        onClick={() => setDrawerOpen(false)} // <-- make sure you have setDrawerOpen in parent
        size="small"
        sx={{
          color: "grey.400",
          "&:hover": { color: "error.main", transform: "scale(1.1)" },
          transition: "all 0.2s ease-in-out",
        }}
      >
        <CloseIcon />
      </IconButton>
    </Box>

    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
      Add your pet’s details to get personalized recommendations.
    </Typography>

    <PetProfileForm />
  </>
)}

    {drawerType === "reminders" && (
  <>
    {/* Header with close button */}
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        mb: 1,
      }}
    >
      <Typography variant="h5" color="warning.light">
        🗓️ Manage Reminders
      </Typography>

      <IconButton
        onClick={() => setDrawerOpen(false)} // <-- parent handler to close drawer
        size="small"
        sx={{
          color: "grey.400",
          "&:hover": { color: "error.main", transform: "scale(1.1)" },
          transition: "all 0.2s ease-in-out",
        }}
      >
        <CloseIcon />
      </IconButton>
    </Box>

    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
      Keep track of your pet’s activities and appointments.
    </Typography>

    <RemindersPanel />
  </>
)}
      </Drawer>
    </Box>
  );
}
