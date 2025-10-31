"use client";

import React, { useState } from "react";
import {
  Box,
  TextField,
  MenuItem,
  Button,
  Typography,
  Paper,
  Stack,
} from "@mui/material";
import { apiPost } from "../lib/api";

export default function PetProfileForm() {
  const userId = 1;
  const [name, setName] = useState("");
  const [species, setSpecies] = useState("dog");
  const [breed, setBreed] = useState("");
  const [weight, setWeight] = useState<number | "">("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    try {
      await apiPost("/api/pets", {
        userId,
        name,
        species,
        breed,
        weightKg: weight || undefined,
      });
      setName("");
      setBreed("");
      setWeight("");
      alert("✅ Pet created! Refresh Chat to select it.");
    } catch (err) {
      console.error(err);
      alert("❌ Error creating pet.");
    }
  }

  return (
    <Paper
      elevation={6}
      sx={{
        p: 3,
        borderRadius: 3,
        
        color: "#f8fafc",
        border: "1px solid #334155",
        boxShadow: "0px 0px 20px rgba(59, 130, 246, 0.15)",
      }}
    >
      <Typography
        variant="h5"
        fontWeight={600}
        gutterBottom
        color="primary.light"
      >
        🐾 Create Pet
      </Typography>

      <Typography
        variant="body2"
        color="text.secondary"
        sx={{ mb: 2, color: "#cbd5e1" }}
      >
        Add your pet’s details below to start personalized care.
      </Typography>

      <Box component="form" onSubmit={submit}>
        <Stack spacing={2}>
          <TextField
            label="Pet Name"
            variant="outlined"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            fullWidth
            InputLabelProps={{ style: { color: "#94a3b8" } }}
            InputProps={{
              style: { color: "black" },
            }}
          />

          <TextField
            select
            label="Species"
            value={species}
            onChange={(e) => setSpecies(e.target.value)}
            fullWidth
            InputLabelProps={{ style: { color: "#94a3b8" } }}
            InputProps={{
              style: { color: "black",  },
            }}
          >
            <MenuItem value="dog">Dog</MenuItem>
            <MenuItem value="cat">Cat</MenuItem>
          </TextField>

          <TextField
            label="Breed"
            variant="outlined"
            value={breed}
            onChange={(e) => setBreed(e.target.value)}
            fullWidth
            InputLabelProps={{ style: { color: "#94a3b8" } }}
            InputProps={{
              style: { color: "black", },
            }}
          />

          <TextField
            label="Weight (kg)"
            type="number"
            variant="outlined"
            value={weight}
            onChange={(e) => setWeight(Number(e.target.value))}
            fullWidth
            InputLabelProps={{ style: { color: "#94a3b8" } }}
            InputProps={{
              style: { color: "black", },
            }}
          />

          <Button
            type="submit"
            variant="contained"
            size="large"
            sx={{
              mt: 2,
              textTransform: "none",
              borderRadius: "30px",
              py: 1.2,
              fontWeight: 600,
              bgcolor: "#3b82f6",
              "&:hover": { bgcolor: "#2563eb" },
            }}
          >
            Create Pet
          </Button>
        </Stack>
      </Box>
    </Paper>
  );
}
