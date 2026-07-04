"use client";

import { Chip } from "@mui/material";

interface Props {
  status: string;
}

export default function StatusChip({ status }: Props) {
  const normalized = status.toLowerCase();

  if (normalized === "alive") {
    return <Chip label="Alive" color="success" size="small" />;
  }

  if (normalized === "dead") {
    return <Chip label="Dead" color="error" size="small" />;
  }

  return <Chip label="Unknown" color="default" size="small" />;
}
