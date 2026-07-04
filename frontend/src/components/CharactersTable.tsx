"use client";

import { useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  Alert,
  Avatar,
  Box,
  FormControl,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  TextField,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { DataGrid, GridColDef, GridPaginationModel } from "@mui/x-data-grid";
import { AxiosError } from "axios";
import { api } from "@/lib/api";
import {
  buildCharacterSearchParams,
  getCharactersErrorMessage,
  parseCharacterQuery,
} from "@/lib/characterQuery";
import { Character, CharactersResponse } from "@/types/character";
import CharactersTableSkeleton from "@/components/CharactersTableSkeleton";
import StatusChip from "@/components/StatusChip";

export default function CharactersTable() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const initialQuery = useMemo(
    () => parseCharacterQuery(searchParams),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  const [rows, setRows] = useState<Character[]>([]);
  const [rowCount, setRowCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [firstLoadDone, setFirstLoadDone] = useState(false);
  const [error, setError] = useState("");

  const [name, setName] = useState(initialQuery.name);
  const [debouncedName, setDebouncedName] = useState(initialQuery.name);
  const [status, setStatus] = useState(initialQuery.status);
  const [gender, setGender] = useState(initialQuery.gender);
  const [paginationModel, setPaginationModel] = useState<GridPaginationModel>({
    page: initialQuery.page,
    pageSize: initialQuery.pageSize,
  });

  useEffect(() => {
    const timeout = setTimeout(() => {
      setDebouncedName(name.trim());
      setPaginationModel((prev) => ({ ...prev, page: 0 }));
    }, 400);

    return () => clearTimeout(timeout);
  }, [name]);

  useEffect(() => {
    setPaginationModel((prev) => ({ ...prev, page: 0 }));
  }, [status, gender]);

  useEffect(() => {
    const query = buildCharacterSearchParams({
      page: paginationModel.page,
      pageSize: paginationModel.pageSize,
      name: debouncedName,
      status,
      gender,
    });

    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  }, [paginationModel.page, paginationModel.pageSize, debouncedName, status, gender, pathname, router]);

  useEffect(() => {
    async function loadCharacters() {
      setLoading(true);
      setError("");

      try {
        const response = await api.get<CharactersResponse>("/characters", {
          params: {
            page: paginationModel.page + 1,
            name: debouncedName || undefined,
            status: status || undefined,
            gender: gender || undefined,
          },
        });

        setRows(response.data.results);
        setRowCount(response.data.info.count);
      } catch (err) {
        const statusCode = err instanceof AxiosError ? err.response?.status : undefined;
        setError(getCharactersErrorMessage(statusCode));
        setRows([]);
        setRowCount(0);
      } finally {
        setLoading(false);
        setFirstLoadDone(true);
      }
    }

    loadCharacters();
  }, [paginationModel.page, debouncedName, status, gender]);

  const columns = useMemo<GridColDef<Character>[]>(
    () => [
      {
        field: "image",
        headerName: "Avatar",
        width: isMobile ? 72 : 90,
        sortable: false,
        renderCell: (params) => <Avatar src={params.value} alt={params.row.name} />,
      },
      { field: "name", headerName: "Name", flex: 1, minWidth: isMobile ? 150 : 180 },
      {
        field: "status",
        headerName: "Status",
        width: 130,
        renderCell: (params) => <StatusChip status={String(params.value)} />,
      },
      {
        field: "species",
        headerName: "Species",
        width: 160,
        hideable: true,
      },
      {
        field: "gender",
        headerName: "Gender",
        width: 150,
        hideable: true,
      },
    ],
    [isMobile]
  );

  if (loading && !firstLoadDone) {
    return <CharactersTableSkeleton />;
  }

  return (
    <Paper
      sx={{
        p: { xs: 1.5, sm: 2 },
        background: "rgba(17, 24, 39, 0.86)",
        backdropFilter: "blur(12px)",
        border: "1px solid rgba(255,255,255,0.08)",
        boxShadow: "0 22px 70px rgba(0,0,0,0.34)",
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
        <TextField
          label="Search by name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          fullWidth
        />

        <FormControl fullWidth>
          <InputLabel>Status</InputLabel>
          <Select
            label="Status"
            value={status}
            onChange={(event) => setStatus(event.target.value)}
          >
            <MenuItem value="">All</MenuItem>
            <MenuItem value="alive">Alive</MenuItem>
            <MenuItem value="dead">Dead</MenuItem>
            <MenuItem value="unknown">Unknown</MenuItem>
          </Select>
        </FormControl>

        <FormControl fullWidth>
          <InputLabel>Gender</InputLabel>
          <Select
            label="Gender"
            value={gender}
            onChange={(event) => setGender(event.target.value)}
          >
            <MenuItem value="">All</MenuItem>
            <MenuItem value="female">Female</MenuItem>
            <MenuItem value="male">Male</MenuItem>
            <MenuItem value="genderless">Genderless</MenuItem>
            <MenuItem value="unknown">Unknown</MenuItem>
          </Select>
        </FormControl>
      </Box>

      {error && <Alert severity={error.includes("Too many") ? "warning" : "error"} sx={{ mb: 2 }}>{error}</Alert>}

      <Box sx={{ height: { xs: 560, sm: 650 }, width: "100%" }}>
        <DataGrid
          rows={rows}
          columns={columns}
          rowCount={rowCount}
          loading={loading}
          paginationMode="server"
          paginationModel={paginationModel}
          onPaginationModelChange={setPaginationModel}
          pageSizeOptions={[20]}
          disableRowSelectionOnClick
          onRowClick={(params) => router.push(`/characters/${params.row.id}`)}
          localeText={{ noRowsLabel: "No characters found" }}
          initialState={{
            columns: {
              columnVisibilityModel: {
                species: !isMobile,
                gender: !isMobile,
              },
            },
          }}
          sx={{
            borderColor: "rgba(255,255,255,0.08)",
            "& .MuiDataGrid-row": {
              cursor: "pointer",
            },
          }}
        />
      </Box>
    </Paper>
  );
}
