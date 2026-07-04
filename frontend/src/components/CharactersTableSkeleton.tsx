"use client";

import { Box, Paper, Skeleton } from "@mui/material";

export default function CharactersTableSkeleton() {
  return (
    <Paper
      sx={{
        p: 2,
        background: "rgba(17, 24, 39, 0.86)",
        backdropFilter: "blur(12px)",
        border: "1px solid rgba(255,255,255,0.08)",
      }}
    >
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "2fr 1fr 1fr" },
          gap: 2,
          mb: 2,
        }}
      >
        <Skeleton variant="rounded" height={56} />
        <Skeleton variant="rounded" height={56} />
        <Skeleton variant="rounded" height={56} />
      </Box>

      <Box sx={{ display: "grid", gap: 1.5 }}>
        {Array.from({ length: 8 }).map((_, index) => (
          <Skeleton key={index} variant="rounded" height={58} />
        ))}
      </Box>
    </Paper>
  );
}
