"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  Alert,
  Box,
  Button,
  Chip,
  Divider,
  Grid,
  List,
  ListItem,
  ListItemText,
  Paper,
  Typography,
} from "@mui/material";
import { AxiosError } from "axios";
import { api } from "@/lib/api";
import { getCharactersErrorMessage } from "@/lib/characterQuery";
import CharacterDetailsSkeleton from "@/components/CharacterDetailsSkeleton";
import { Character } from "@/types/character";
import StatusChip from "@/components/StatusChip";

export default function CharacterDetails() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const id = params.id;

  const [character, setCharacter] = useState<Character | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadCharacter() {
      setLoading(true);
      setError("");

      try {
        const response = await api.get<Character>(`/characters/${id}`);
        setCharacter(response.data);
      } catch (err) {
        const statusCode = err instanceof AxiosError ? err.response?.status : undefined;
        setError(getCharactersErrorMessage(statusCode).replace("characters", "character details"));
      } finally {
        setLoading(false);
      }
    }

    if (id) loadCharacter();
  }, [id]);

  if (loading) {
    return <CharacterDetailsSkeleton />;
  }

  if (error || !character) {
    return <Alert severity="error">{error || "Character not found."}</Alert>;
  }

  return (
    <Box>
      <Button variant="outlined" sx={{ mb: 3 }} onClick={() => router.push("/characters")}>
        Back to characters
      </Button>

      <Paper
        sx={{
          p: 3,
          background: "rgba(17, 24, 39, 0.86)",
          backdropFilter: "blur(12px)",
          border: "1px solid rgba(255,255,255,0.08)",
          boxShadow: "0 22px 70px rgba(0,0,0,0.34)",
        }}
      >
        <Grid container spacing={4}>
          <Grid size={{ xs: 12, md: 4 }}>
            <Box
              component="img"
              src={character.image}
              alt={character.name}
              sx={{
                width: "100%",
                borderRadius: 3,
                border: "1px solid rgba(255,255,255,0.12)",
              }}
            />
          </Grid>

          <Grid size={{ xs: 12, md: 8 }}>
            <Typography variant="h3" fontWeight={900} sx={{ mb: 2 }}>
              {character.name}
            </Typography>

            <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", mb: 3 }}>
              <StatusChip status={character.status} />
              <Chip label={character.species} />
              <Chip label={character.gender} />
            </Box>

            <Typography variant="h6">Origin</Typography>
            <Typography color="text.secondary" sx={{ mb: 2 }}>
              {character.origin?.name || "Unknown"}
            </Typography>

            <Typography variant="h6">Last known location</Typography>
            <Typography color="text.secondary" sx={{ mb: 3 }}>
              {character.location?.name || "Unknown"}
            </Typography>

            <Divider sx={{ my: 3 }} />

            <Typography variant="h5" fontWeight={800} sx={{ mb: 1 }}>
              Episodes
            </Typography>

            <List dense>
              {character.episodes?.map((episode) => (
                <ListItem key={episode.id} disablePadding>
                  <ListItemText
                    primary={`${episode.code} — ${episode.name}`}
                    secondary={episode.airDate}
                  />
                </ListItem>
              ))}
            </List>
          </Grid>
        </Grid>
      </Paper>
    </Box>
  );
}
