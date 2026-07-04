"use client";

import { Container } from "@mui/material";
import AppHeader from "@/components/AppHeader";
import CharacterDetails from "@/components/CharacterDetails";
import ProtectedRoute from "@/components/ProtectedRoute";

export default function CharacterPage() {
  return (
    <ProtectedRoute>
      <AppHeader />
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <CharacterDetails />
      </Container>
    </ProtectedRoute>
  );
}
