import {
  Box,
  Button,
  Card,
  CardContent,
  TextField,
  Typography,
} from "@mui/material";

import { useState } from "react";
import { useNavigate } from "react-router-dom";

import logo from "../../assets/images/tropical-ceylon-logo2.png";
import "./Login.css";

import { signIn } from "../../services/authService";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setError("");

    if (!email || !password) {
      setError("Please enter your email and password.");
      return;
    }

    try {
      setLoading(true);

      await signIn(email, password);

      navigate("/dashboard");
    } catch (error: any) {
      console.error("Login error:", error);

      setError(
        error?.message || "Invalid email or password."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box className="login-page">
      <Card className="login-card">
        <CardContent>

          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              mb: 3,
            }}
          >
            <img
              src={logo}
              alt="Tropical Ceylon Voyages"
              className="logo"
            />

            <Typography
              variant="h5"
              sx={{
                fontWeight: 700,
                mt: 2,
              }}
            >
              Tropical Ceylon Voyages
            </Typography>

            <Typography
              color="text.secondary"
              sx={{
                mt: 1,
              }}
            >
              Booking Management System
            </Typography>
          </Box>

          <TextField
            fullWidth
            label="Email"
            type="email"
            margin="normal"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <TextField
            fullWidth
            label="Password"
            type="password"
            margin="normal"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleLogin();
              }
            }}
          />

          {error && (
            <Typography
              color="error"
              sx={{
                mt: 2,
                fontSize: "14px",
              }}
            >
              {error}
            </Typography>
          )}

          <Button
            variant="contained"
            fullWidth
            size="large"
            sx={{ mt: 3 }}
            onClick={handleLogin}
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </Button>

        </CardContent>
      </Card>
    </Box>
  );
}