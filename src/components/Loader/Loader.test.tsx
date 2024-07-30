// Loader.test.tsx
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import Loader from "./Loader"; // Adjust the import based on your file structure
import { describe, it, expect } from "vitest";

describe("Loader Component", () => {
  it("renders children when not loading", () => {
    render(
      <Loader isLoading={false} size="md">
        <div>Loaded content</div>
      </Loader>
    );
    expect(screen.getByText("Loaded content")).toBeInTheDocument();
  });

  it("renders the default spinner when loading", () => {
    render(
      <Loader isLoading={true} size="md">
        <div>Loaded content</div>
      </Loader>
    );
    expect(screen.queryByText("Loaded content")).not.toBeInTheDocument();
    expect(screen.getByRole("status")).toBeInTheDocument(); // Assuming the default spinner has a role of status
  });

  it("applies the correct size class to the spinner", () => {
    const { container } = render(
      <Loader isLoading={true} size="lg">
        <div>Loaded content</div>
      </Loader>
    );
    const spinnerDiv = container.querySelector("div");
    expect(spinnerDiv).toHaveClass("w-8 h-8"); // size class for 'lg'
  });

  it("renders the custom spinner when provided", () => {
    render(
      <Loader
        isLoading={true}
        size="md"
        alternateSpinner={
          <div data-testid="custom-spinner">Custom Spinner</div>
        }
      >
        <div>Loaded content</div>
      </Loader>
    );
    expect(screen.getByTestId("custom-spinner")).toBeInTheDocument();
  });

  it("matches snapshot", () => {
    const { container } = render(
      <Loader isLoading={true} size="md">
        <div>Loaded content</div>
      </Loader>
    );
    expect(container).toMatchSnapshot();
  });

  it("matches snapshot with custom spinner", () => {
    const { container } = render(
      <Loader
        isLoading={true}
        size="md"
        alternateSpinner={
          <div data-testid="custom-spinner">Custom Spinner</div>
        }
      >
        <div>Loaded content</div>
      </Loader>
    );
    expect(container).toMatchSnapshot();
  });
});
