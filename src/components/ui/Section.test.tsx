import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { SectionHeading } from "@/components/ui/Section";

describe("SectionHeading", () => {
  it("renders the index marker, title and description", () => {
    render(<SectionHeading index="01" eyebrow="Career narrative" title="Evolution" description="Hello there." />);

    expect(screen.getByRole("heading", { name: "Evolution" })).toBeInTheDocument();
    expect(screen.getByText("01")).toBeInTheDocument();
    expect(screen.getByText("Career narrative")).toBeInTheDocument();
    expect(screen.getByText("Hello there.")).toBeInTheDocument();
  });
});
