"use client";

import Image from "next/image";
import { Box, Container, Paper, Typography } from "@mui/material";
import LoginForm from "@/components/LoginForm";

export default function LoginPage() {
  return (
    <Container maxWidth="sm">
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          px: 2,
        }}
      >
        <Paper
          elevation={10}
          sx={{
            width: "100%",
            p: { xs: 3, sm: 4 },
            background: "rgba(17, 24, 39, 0.88)",
            backdropFilter: "blur(14px)",
            border: "1px solid rgba(255,255,255,0.10)",
            boxShadow: "0 24px 80px rgba(0,0,0,0.45)",
          }}
        >
          <Box sx={{ display: "flex", justifyContent: "center", mb: 2 }}>
            <Image
              src="/rick-morty-logo.png"
              alt="Rick and Morty"
              width={360}
              height={120}
              priority
              style={{
                width: "100%",
                maxWidth: "310px",
                height: "auto",
                objectFit: "contain",
              }}
            />
          </Box>

          <Typography
            variant="body1"
            color="text.secondary"
            sx={{ mb: 3, textAlign: "center" }}
          >
            Sign in to manage multiverse characters.
          </Typography>

          <LoginForm />
        </Paper>
      </Box>
    </Container>
  );
}
