import { fireEvent, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import Button from "./Button";
import { describe, it, expect, vi } from "vitest";

describe("Button Component", () => {
  it("applies the correct size class to the button", () => {
    render(
      <Button onClick={() => {}} size="sm">
        Click Me
      </Button>
    );
    expect(screen.getByRole("button")).toHaveClass("w-36 h-12"); //size class for "sm"
  });

  it("applies the correct size class to the font", () => {
    render(
      <Button onClick={() => {}} fontSize="sm">
        Click Me
      </Button>
    );
    expect(screen.getByRole("button")).toHaveClass("text-base"); //size class for "sm"
  });

  it("renders the correct font colour", () => {
    render(<Button onClick={() => {}}>Click Me</Button>);
    expect(screen.getByRole("button")).toHaveClass("text-AlburyNavy");
  });

  it("renders the correct button colour", () => {
    render(
      <Button onClick={() => {}} buttonColour="bg-green-500">
        Click Me
      </Button>
    );
    expect(screen.getByRole("button")).toHaveClass("bg-green-500");
  });

  it("doesn't render the button when isVisible is false", () => {
    render(
      <Button onClick={() => {}} isVisible={false}>
        Click Me
      </Button>
    );
    const actualButton = screen.queryByRole("button");
    expect(actualButton).toBeNull();
  });

  it("renders the correct children inside the button", () => {
    render(<Button onClick={() => {}}>I am a button</Button>);
    expect(screen.getByRole("button")).toHaveTextContent("I am a button");
  });

  it("renders the button correctly with the extra className applied", () => {
    render(
      <Button onClick={() => {}} className="underline">
        Click Me
      </Button>
    );
    expect(screen.getByRole("button")).toHaveClass("underline");
  });

  it("runs onClick when the button is clicked", () => {
    const handleClick = vi.fn();
    render(<Button onClick={handleClick}>Click Me</Button>);
    const actualButton = screen.getByRole("button");
    fireEvent.click(actualButton);
    expect(handleClick).toHaveBeenCalledOnce();
  });

  it("matches snapshot", () => {
    const { container } = render(<Button onClick={() => {}}>Click Me</Button>);
    expect(container).toMatchSnapshot();
  });
});
