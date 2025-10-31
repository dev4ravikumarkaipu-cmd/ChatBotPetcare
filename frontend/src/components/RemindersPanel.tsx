"use client";

import React, { useEffect, useState } from "react";
import {
  Box,
  Paper,
  Typography,
  TextField,
  MenuItem,
  Button,
  Stack,
  List,
  ListItem,
  ListItemText,
  Divider,
} from "@mui/material";
import { apiGet, apiPost } from "../lib/api";
import { Title } from "@mui/icons-material";

export default function RemindersPanel() {
  const userId = 1;
  const [reminders, setReminders] = useState<any[]>([]);
  const [title, setTitle] = useState("");
  const [when, setWhen] = useState("");
  const [petId, setPetId] = useState<number | "">("");
  const [pets, setPets] = useState<any[]>([]);

  useEffect(() => {
    fetchAll();
  }, []);

  async function fetchAll() {
    try {
      const r = await apiGet("/api/reminders", { userId });
      setReminders(r.reminders || []);
      const p = await apiGet("/api/pets", { userId });
      setPets(p.pets || []);
    } catch (err) {
      console.error(err);
    }
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!petId) {
      alert("Please select a pet first.");
      return;
    }
    try {
      await apiPost("/api/reminders", {
        userId,
        petId: Number(petId),
        title,
        when,
      });
      setTitle("");
      setWhen("");
      setPetId("");
      fetchAll();
    } catch (err) {
      console.error(err);
      alert("Error creating reminder.");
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
        boxShadow: "0px 0px 20px rgba(234,179,8,0.15)",
        "&:hover": { boxShadow: "0px 0px 25px rgba(234,179,8,0.25)" },
      }}
    >
      <Typography
        variant="h5"
        fontWeight={600}
        gutterBottom
        color="warning.light"
      >
        🗓️ Reminders
      </Typography>

      <Typography
        variant="body2"
        color="#cbd5e1"
        sx={{ mb: 2 }}
      >
        Manage reminders for vet visits, feeding, or grooming.
      </Typography>

      <Divider sx={{ mb: 2, borderColor: "#475569" }} />

      {/* Reminder List */}
      <List dense>
        {reminders.length === 0 && (
          <Typography color="text.secondary" sx={{ mb: 2 }}>
            No reminders yet.
          </Typography>
        )}
        {reminders.map((r) => (
          <ListItem
            key={r.id}
            sx={{
              borderRadius: 2,
              mb: 1,
              color:"black",
              border: "1px solid #475569",
            }}
          >
            <ListItemText
              primary={r.title}
              secondary={`${new Date(r.when).toLocaleString()} — Pet: ${
                r.pet?.name
              }`}
              primaryTypographyProps={{ color:"black", fontWeight: 500 }}
              secondaryTypographyProps={{ color: "#cbd5e1" }}
            />
          </ListItem>
        ))}
      </List>

      <Divider sx={{ my: 0, borderColor: "#475569" }} />
      <Typography
        variant="h5"
        fontWeight={200}
        gutterBottom
        color="warning.light"
      >
        🗓️ Add Reminders
      </Typography>

      {/* Add Reminder Form */}
      <Box component="form" onSubmit={submit}>
        <Stack spacing={2}>
          <TextField
            label="Title"
            variant="outlined"
            fullWidth
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            InputLabelProps={{ style: { color: "#94a3b8" } }}
            InputProps={{
              style: { color: "black",},
            }}
          />

          <TextField
            label="When"
            type="datetime-local"
            variant="outlined"
            fullWidth
            value={when}
            onChange={(e) => setWhen(e.target.value)}
            InputLabelProps={{
              shrink: true,
              style: { color: "#94a3b8" },
            }}
            InputProps={{
              style: { color: "black", },
            }}
          />

          <TextField
            select
            label="Select Pet"
            value={petId}
            onChange={(e) => setPetId(Number(e.target.value) || "")}
            fullWidth
            InputLabelProps={{ style: { color: "#94a3b8" } }}
            InputProps={{
              style: { color: "black",  },
            }}
          >
            <MenuItem value="">Select pet</MenuItem>
            {pets.map((p) => (
              <MenuItem key={p.id} value={p.id}>
                {p.name}
              </MenuItem>
            ))}
          </TextField>

          <Button
            type="submit"
            variant="contained"
            size="large"
            sx={{
              textTransform: "none",
              borderRadius: "30px",
              py: 1.2,
              fontWeight: 600,
              bgcolor: "#22c55e",
              "&:hover": { bgcolor: "#16a34a" },
            }}
          >
            Create Reminder
          </Button>
        </Stack>
      </Box>
    </Paper>
  );
}
