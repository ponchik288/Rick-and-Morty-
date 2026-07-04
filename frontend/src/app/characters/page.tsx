"use client";

import Image from "next/image";
import { Suspense } from "react";
import { Box, Container, Typography } from "@mui/material";
import AppHeader from "@/components/AppHeader";
import CharactersTable from "@/components/CharactersTable";
import CharactersTableSkeleton from "@/components/CharactersTableSkeleton";
import ProtectedRoute from "@/components/ProtectedRoute";

export default function CharactersPage() {
  return (
    <ProtectedRoute>
      <AppHeader />

      <Container maxWidth="xl" sx={{ py: { xs: 2.5, sm: 4 } }}>
        <Box
          sx={{
            mb: 3,
            display: "flex",
            alignItems: "center",
            gap: 2,
            flexWrap: "wrap",
          }}
        >
          <Image
            src="/rick-morty-logo.png"
            alt="Rick and Morty"
            width={210}
            height={70}
            priority
            style={{
              width: "auto",
              height: "42px",
              objectFit: "contain",
            }}
          />

          <Box>
            <Typography variant="h4" fontWeight={800}>
              Characters
            </Typography>
            <Typography color="text.secondary">
              Search, filter and open character details.
            </Typography>
          </Box>
        </Box>

        <Suspense fallback={<CharactersTableSkeleton />}>
          <CharactersTable />
        </Suspense>
      </Container>
    </ProtectedRoute>
  );
}
