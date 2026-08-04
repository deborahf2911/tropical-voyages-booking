import {
  Box,
  Button,
  Card,
  CardContent,
  TextField,
  Typography
} from "@mui/material";

import { useNavigate } from "react-router-dom";

// import logo from "../../assets/logo/tropical-ceylon-logo.png";
import logo from "../../assets/images/tropical-ceylon-logo2.png";
import "./Login.css";

export default function Login() {

  const navigate = useNavigate();

  const handleLogin = () => {
    // Authentication will be added later
    navigate("/dashboard");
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
            label="Username"
            margin="normal"
          />

          <TextField
            fullWidth
            label="Password"
            type="password"
            margin="normal"
          />

          <Button
            variant="contained"
            fullWidth
            size="large"
            sx={{ mt: 3 }}
            onClick={handleLogin}
          >
            Login
          </Button>

        </CardContent>

      </Card>

    </Box>
  );
}