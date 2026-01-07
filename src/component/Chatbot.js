import React, { useState } from "react";
import { Grid, Typography, TextField, Button, Paper } from "@mui/material";
import ChatIcon from "@mui/icons-material/Chat";
import CloseIcon from "@mui/icons-material/Close";
import FollowCursor from "./FollowCursor"; // Import FollowCursor component

const Chatbot = () => {
  const initialMessages = [{ text: "Hello! How can I assist you today?", sender: "bot" }];
  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const fetchAIResponse = async (userInput) => {
    try {
      setLoading(true);
      const response = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer REPLACE_WITH_YOUR_OPENAI_API_KEY`,
        },
        body: JSON.stringify({
          model: "gpt-4",
          messages: [
            { role: "system", content: "You are a helpful AI assistant." },
            { role: "user", content: userInput },
          ],
          max_tokens: 100,
        }),
      });
      const data = await response.json();
      setLoading(false);
      return data.choices?.[0]?.message?.content || "I'm sorry, I didn't understand that.";
    } catch (error) {
      console.error("Error fetching AI response:", error);
      setLoading(false);
      return "Sorry, something went wrong. Please try again!";
    }
  };

  const handleSend = async () => {
    if (!input.trim()) return;
    setMessages((prev) => [...prev, { text: input, sender: "user" }]);
    setInput("");
    const botReplyText = await fetchAIResponse(input);
    setMessages((prev) => [...prev, { text: botReplyText, sender: "bot" }]);
  };

  return (
    <div>
      {/* Chat button with follow cursor */}
      {!isOpen && (
        <FollowCursor hoverScale={1.5}>
          <Button
            variant="contained"
            color="primary"
            onClick={() => setIsOpen(true)}
            style={{
              position: "fixed",
              bottom: 60,
              right: 10,
              borderRadius: "50%",
              width: 50,
              height: 50,
              minWidth: 50,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <ChatIcon fontSize="medium" />
          </Button>
        </FollowCursor>
      )}

      {/* Chat interface */}
      {isOpen && (
        <Paper style={{ position: "fixed", bottom: 80, right: 20, width: 320 }}>
          <Grid container alignItems="center" justifyContent="space-between" sx={{ bgcolor: "primary.main", color: "white", padding: 1 }}>
            <Typography variant="h6">Chatbot</Typography>
            <CloseIcon
              onClick={() => {
                setIsOpen(false);
                setMessages(initialMessages);
              }}
              style={{ cursor: "pointer" }}
            />
          </Grid>
          <Grid container direction="column" spacing={1} sx={{ height: "40vh", overflowY: "auto", padding: 1 }}>
            {messages.map((msg, index) => (
              <Grid item key={index} alignSelf={msg.sender === "user" ? "flex-end" : "flex-start"}>
                <Typography variant="body2" sx={{ padding: 1, borderRadius: 1, bgcolor: msg.sender === "user" ? "success.main" : "grey.300", color: msg.sender === "user" ? "white" : "black" }}>
                  {msg.text}
                </Typography>
              </Grid>
            ))}
            {loading && (
              <Grid item>
                <Typography variant="body2" sx={{ padding: 1, bgcolor: "grey.300", borderRadius: 1 }}>Typing...</Typography>
              </Grid>
            )}
          </Grid>
          <Grid container spacing={1} sx={{ padding: 1 }}>
            <Grid item xs>
              <TextField
                fullWidth
                variant="outlined"
                size="small"
                placeholder="Type a message..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                disabled={loading}
              />
            </Grid>
            <Grid item>
              <Button variant="contained" color="primary" onClick={handleSend} disabled={loading}>Send</Button>
            </Grid>
          </Grid>
        </Paper>
      )}
    </div>
  );
};

export default Chatbot;
