"use client";

import { Box, Grid, Paper, Skeleton } from "@mui/material";

export default function CharacterDetailsSkeleton() {
  return (
    <Paper
      sx={{
        p: 3,
        background: "rgba(17, 24, 39, 0.86)",
        backdropFilter: "blur(12px)",
        border: "1px solid rgba(255,255,255,0.08)",
      }}
    >
      <Grid container spacing={4}>
        <Grid size={{ xs: 12, md: 4 }}>
          <Skeleton variant="rounded" sx={{ width: "100%", aspectRatio: "1 / 1" }} />
        </Grid>

        <Grid size={{ xs: 12, md: 8 }}>
          <Skeleton variant="text" height={64} width="70%" />
          <Box sx={{ display: "flex", gap: 1, mb: 3 }}>
            <Skeleton variant="rounded" width={90} height={32} />
            <Skeleton variant="rounded" width={90} height={32} />
            <Skeleton variant="rounded" width={90} height={32} />
          </Box>
          <Skeleton variant="text" width="35%" />
          <Skeleton variant="text" width="60%" />
          <Skeleton variant="text" width="35%" sx={{ mt: 2 }} />
          <Skeleton variant="text" width="55%" />

          <Box sx={{ display: "grid", gap: 1, mt: 4 }}>
            {Array.from({ length: 6 }).map((_, index) => (
              <Skeleton key={index} variant="rounded" height={42} />
            ))}
          </Box>
        </Grid>
      </Grid>
    </Paper>
  );
}
