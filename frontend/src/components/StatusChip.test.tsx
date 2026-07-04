import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import StatusChip from "@/components/StatusChip";

describe("StatusChip", () => {
  it("renders alive status", () => {
    render(<StatusChip status="Alive" />);
    expect(screen.getByText("Alive")).toBeInTheDocument();
  });

  it("renders unknown status", () => {
    render(<StatusChip status="unknown" />);
    expect(screen.getByText("unknown")).toBeInTheDocument();
  });
});
