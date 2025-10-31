"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Paper,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  TextField,
  Button,
  IconButton,
  Tooltip,
  Avatar,
} from "@mui/material";
import SendIcon from "@mui/icons-material/Send";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import DoneIcon from "@mui/icons-material/Done";
import { apiGet, apiPost } from "../lib/api";

// Markdown + syntax highlight
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";
import rehypeHighlight from "rehype-highlight";

type Message = { sender: "user" | "bot"; text: string; time?: string };

export default function ChatWindow() {
  const userId = 1;
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [pets, setPets] = useState<any[]>([]);
  const [petId, setPetId] = useState<number | undefined>(undefined);
  const [loading, setLoading] = useState(false);
  const [typing, setTyping] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    fetchPets();
    loadHistory();
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, typing]);

  async function fetchPets() {
    try {
      const res = await apiGet("/api/pets", { userId });
      setPets(res.pets || []);
      if (res.pets?.length) setPetId(res.pets[0].id);
    } catch (err) {
      console.error("fetchPets", err);
    }
  }

  async function loadHistory() {
    try {
      const res = await apiGet(`/api/chat/history/${userId}`);
      setMessages(res || []);
    } catch (err) {
      console.error("history", err);
    }
  }

  async function send() {
    const text = input.trim();
    if (!text) return;
    const userMsg: Message = { sender: "user", text, time: new Date().toISOString() };
    setMessages((m) => [...m, userMsg]);
    setInput("");
    setTyping(true);
    try {
      const res = await apiPost("/api/chat", { userId, petId, message: text });
      const replyText = res.reply || "No reply";
      setMessages((m) => [
        ...m,
        { sender: "bot", text: replyText, time: new Date().toISOString() },
      ]);
    } catch (err) {
      console.error(err);
      setMessages((m) => [
        ...m,
        { sender: "bot", text: "Error contacting backend.", time: new Date().toISOString() },
      ]);
    } finally {
      setTyping(false);
    }
  }

  async function copyText(index: number, text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 2000);
    } catch (e) {
      console.error("copy failed", e);
    }
  }

  // Typing indicator animation
  function TypingDots() {
    return (
      <Box sx={{ display: "flex", gap: 0.6 }}>
        {[0, 1, 2].map((i) => (
          <Box
            key={i}
            sx={{
              width: 6,
              height: 6,
              borderRadius: "50%",
              bgcolor: "#94a3b8",
              animation: `blink 1.4s infinite ${i * 0.2}s`,
              '@keyframes blink': {
                '0%, 80%, 100%': { opacity: 0.2 },
                '40%': { opacity: 1 },
              },
            }}
          />
        ))}
      </Box>
    );
  }

  function MessageBubble({ m, i }: { m: Message; i: number }) {
    const isUser = m.sender === "user";
    return (
      <Box
        key={i}
        sx={{ display: "flex", gap: 1, justifyContent: isUser ? "flex-end" : "flex-start" }}
      >
        {!isUser && <Avatar sx={{ width: 32, height: 32 }}>🤖</Avatar>}

        <Paper
          elevation={1}
          sx={{
            px: 4,
            py: 1,
            borderRadius: 2,
            maxWidth: "78%",
            position: "relative",
            bgcolor: isUser ? "#dbeafe" : "#ffffff",
            color: "#0f172a",
            boxShadow: "0 1px 2px rgba(0,0,0,0.06)",
            wordBreak: "break-word",
          }}
        >
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            rehypePlugins={[rehypeRaw, rehypeHighlight]}
          >
            {m.text.replace(/\n{2,}/g, "\n")}
          </ReactMarkdown>

          <Box sx={{ position: "absolute", top: 6, right: 6 }}>
            <Tooltip title="Copy" placement="left">
              <IconButton
                size="small"
                onClick={() => copyText(i, m.text)}
                sx={{ color: "#475569" }}
              >
                {copiedIndex === i ? (
                  <DoneIcon fontSize="small" color="success" />
                ) : (
                  <ContentCopyIcon fontSize="small" />
                )}
              </IconButton>
            </Tooltip>
          </Box>
        </Paper>

        {isUser && <Avatar sx={{ width: 32, height: 32 }}>👤</Avatar>}
      </Box>
    );
  }

  return (
    <Paper
      elevation={3}
      sx={{ display: "flex", flexDirection: "column", height: "100%", bgcolor: "#f1f5f9", borderRadius: 3, overflow: "hidden" }}
    >
      <AppBar position="static" sx={{ bgcolor: "#0f172a" }}>
        <Toolbar sx={{ justifyContent: "space-between" }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <Typography variant="h6" fontWeight={600}>PetCare — Chat</Typography>
            <Typography variant="caption" color="grey.300">Chat like ChatGPT</Typography>
          </Box>

          <FormControl size="small" sx={{ minWidth: 150, bgcolor: "white", borderRadius: 1 }}>
            <InputLabel id="pet-select-label">Pet</InputLabel>
            <Select
              labelId="pet-select-label"
              value={petId ?? ""}
              label="Pet"
              onChange={(e) => setPetId(Number(e.target.value) || undefined)}
            >
              <MenuItem value="">No pet</MenuItem>
              {pets.map((p) => (
                <MenuItem key={p.id} value={p.id}>{p.name} ({p.species})</MenuItem>
              ))}
            </Select>
          </FormControl>
        </Toolbar>
      </AppBar>

      <Box
        ref={scrollRef}
        sx={{ flex: 1, overflowY: "auto", p: 2, display: "flex", flexDirection: "column", gap: 2, backgroundColor: "#f8fafc" }}
      >
        {messages.length === 0 && (
          <Typography align="center" color="text.secondary" sx={{ mt: 4 }}>
            💬 Try asking: <b>My dog is vomiting</b> or <b>Find a vet near Hyderabad</b>
          </Typography>
        )}

        {messages.map((m, i) => (
          <MessageBubble key={i} m={m} i={i} />
        ))}

        {typing && (
          <Box sx={{ display: "flex", gap: 1, alignItems: "center" }}>
            <Avatar sx={{ width: 32, height: 32 }}>🤖</Avatar>
            <Paper sx={{ px: 2, py: 1, borderRadius: 2, bgcolor: "#ffffff" }}>
              <TypingDots />
            </Paper>
          </Box>
        )}
      </Box>

      <Box sx={{ p: 2, borderTop: "1px solid #e2e8f0", display: "flex", alignItems: "center", gap: 2, bgcolor: "white" }}>
        <TextField
          fullWidth
          size="medium"
          placeholder="Ask about your pet... (supports code/markdown)"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send()}
        />
        <Button
          variant="contained"
          color="primary"
          endIcon={<SendIcon />}
          onClick={send}
          sx={{ borderRadius: "50px", px: 3, py: 1.25 }}
          disabled={typing}
        >
          Send
        </Button>
      </Box>
    </Paper>
  );
}