import { fireEvent, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import IconButton from "./IconButton";
import { describe, it, expect, vi } from "vitest";
import { ThumbsUp } from "lucide-react";

describe("IconButton Component", () => {
  it("applies the correct size class to the icon button", () => {
    render(<IconButton onClick={() => {}} size="lg"></IconButton>);
    expect(screen.getByRole("button")).toHaveClass("w-fit h-9"); //size class for "lg"
  });

  it("renders the correct icon inside the button", () => {
    render(<IconButton onClick={() => {}} buttonIcon={ThumbsUp}></IconButton>);
    expect(screen.getByRole("button").querySelector("svg")).toBeInTheDocument();
  });

  it("renders the icon button correctly with the extra className applied", () => {
    render(
      <IconButton onClick={() => {}} className="text-red-500"></IconButton>
    );
    expect(screen.getByRole("button")).toHaveClass("text-red-500");
  });

  it("doesn't render the icon button when isVisible is false", () => {
    <IconButton onClick={() => {}} isVisible={false}></IconButton>;
    const actualButton = screen.queryByRole("button");
    expect(actualButton).toBeNull();
  });

  it("renders the correct text next to the icon", () => {
    render(
      <IconButton onClick={() => {}} buttonText="This is the text"></IconButton>
    );
    expect(screen.getByRole("button")).toHaveTextContent("This is the text");
  });

  it("applies the correct size class to the text", () => {
    render(
      <IconButton
        onClick={() => {}}
        buttonText="Icon button text"
        textSize="sm"
      ></IconButton>
    );
    expect(screen.getByRole("button").getElementsByTagName("span")[0]).toHaveClass("text-xs");//size class for "sm"
  });

  it("runs onClick when the button is clicked", () => {
    const handleClick = vi.fn();
    render(<IconButton onClick={handleClick}></IconButton>);
    const actualButton = screen.getByRole("button");
    fireEvent.click(actualButton);
    expect(handleClick).toHaveBeenCalledOnce();
  });

  it("matches snapshot", () => {
    const { container } = render(<IconButton onClick={() => {}}></IconButton>);
    expect(container).toMatchSnapshot();
  });
});
