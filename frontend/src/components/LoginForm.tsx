"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Alert, Box, Button, TextField, Typography } from "@mui/material";
import * as yup from "yup";
import { api } from "@/lib/api";
import { useAuthStore } from "@/store/authStore";

const schema = yup.object({
  email: yup.string().email("Enter a valid email").required("Email is required"),
  password: yup.string().min(6, "Minimum 6 characters").required("Password is required"),
});

export default function LoginForm() {
  const router = useRouter();
  const accessToken = useAuthStore((state) => state.accessToken);
  const setAuth = useAuthStore((state) => state.setAuth);

  const [email, setEmail] = useState("admin@example.com");
  const [password, setPassword] = useState("admin123");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (accessToken) {
      router.replace("/characters");
    }
  }, [accessToken, router]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    try {
      await schema.validate({ email, password });
      setLoading(true);

      const response = await api.post("/auth/login", { email, password });
      setAuth(response.data);
      router.replace("/characters");
    } catch (err: unknown) {
      if (err instanceof yup.ValidationError) {
        setError(err.message);
      } else {
        setError("Login failed. Check email and password.");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ display: "grid", gap: 2 }}>
      {error && <Alert severity="error">{error}</Alert>}

      <TextField
        label="Email"
        type="email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        fullWidth
      />

      <TextField
        label="Password"
        type="password"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
        fullWidth
      />

      <Button type="submit" variant="contained" size="large" disabled={loading}>
        {loading ? "Signing in..." : "Login"}
      </Button>

      <Typography variant="body2" color="text.secondary">
        Test user: admin@example.com / admin123
      </Typography>
    </Box>
  );
}
