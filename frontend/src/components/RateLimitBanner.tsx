"use client";

import { useEffect, useState } from "react";
import { Alert, Snackbar } from "@mui/material";

export default function RateLimitBanner() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function handleRateLimit() {
      setOpen(true);
    }

    window.addEventListener("api-rate-limit", handleRateLimit);
    return () => window.removeEventListener("api-rate-limit", handleRateLimit);
  }, []);

  return (
    <Snackbar
      open={open}
      autoHideDuration={7000}
      onClose={() => setOpen(false)}
      anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
    >
      <Alert severity="warning" variant="filled" onClose={() => setOpen(false)}>
        Too many requests. Please wait a few minutes before trying again.
      </Alert>
    </Snackbar>
  );
}
