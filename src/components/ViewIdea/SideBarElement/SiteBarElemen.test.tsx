import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SideBarElement } from "./SideBarElement";

describe("SideBarElement", () => {
  it("renders the subtitle and content when not hidden", () => {
    render(
      <SideBarElement
        content="This is the content"
        subtitle="This is the subtitle"
      />
    );

    // Check if the subtitle is rendered
    expect(screen.getByText("This is the subtitle")).toBeInTheDocument();
    // Check if the content is rendered
    expect(screen.getByText("This is the content")).toBeInTheDocument();
  });

  it("does not render anything when hidden is true", () => {
    const { container } = render(
      <SideBarElement
        content="This content will be hidden"
        subtitle="Hidden subtitle"
        hidden={true}
      />
    );

    // Check that nothing is rendered
    expect(container.firstChild).toBeNull();
  });

  it("renders different content and subtitle when provided", () => {
    render(
      <SideBarElement
        content="Different content"
        subtitle="Different subtitle"
      />
    );

    // Check if the different subtitle is rendered
    expect(screen.getByText("Different subtitle")).toBeInTheDocument();
    // Check if the different content is rendered
    expect(screen.getByText("Different content")).toBeInTheDocument();
  });
});
