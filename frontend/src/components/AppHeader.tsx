"use client";

import Image from "next/image";
import { AppBar, Avatar, Box, Button, Toolbar, Typography } from "@mui/material";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/authStore";

export default function AppHeader() {
  const router = useRouter();
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  function handleLogout() {
    logout();
    router.replace("/login");
  }

  return (
    <AppBar
      position="sticky"
      color="transparent"
      elevation={0}
      sx={{
        background: "rgba(13, 17, 23, 0.72)",
        backdropFilter: "blur(14px)",
        borderBottom: "1px solid rgba(255,255,255,0.08)",
      }}
    >
      <Toolbar sx={{ gap: 2, minHeight: 72 }}>
        <Avatar
          src="https://rickandmortyapi.com/api/character/avatar/1.jpeg"
          alt="Rick Sanchez"
          sx={{
            width: 46,
            height: 46,
            border: "2px solid rgba(34,197,94,0.75)",
            boxShadow: "0 0 22px rgba(34,197,94,0.45)",
            flexShrink: 0,
          }}
        />

        <Box sx={{ flexGrow: 1, display: "flex", alignItems: "center" }}>
          <Image
            src="/rick-morty-logo.png"
            alt="Rick and Morty"
            width={260}
            height={86}
            priority
            style={{
              width: "auto",
              height: "48px",
              objectFit: "contain",
            }}
          />
        </Box>

        <Typography
          color="text.secondary"
          sx={{ display: { xs: "none", sm: "block" } }}
        >
          {user?.name}
        </Typography>

        <Button variant="outlined" color="primary" onClick={handleLogout}>
          Logout
        </Button>
      </Toolbar>
    </AppBar>
  );
}
