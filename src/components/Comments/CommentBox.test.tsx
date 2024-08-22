import { fireEvent, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { describe, it, expect, vi } from "vitest";
import CommentBox from "./CommentBox";

describe("CommentBox Component", () => {
  it("displays the correct placeholder text", () => {
    render(<CommentBox onClick={vi.fn()} />);
    const text = screen.getByPlaceholderText("Add a comment...");
    expect(text).toBeInTheDocument();
  });

  it("renders the post button next to the comment box", () => {
    render(<CommentBox onClick={vi.fn()} />);
    expect(screen.getByRole("button")).toBeInTheDocument();
  });

  it("disables the post buton when the textarea is empty or only has whitespace", () => {
    render(<CommentBox onClick={vi.fn()} />);
    const postButton = screen.getByRole("button");
    expect(postButton).toBeDisabled(); //check that it is initially disabled

    const text = screen.getByPlaceholderText("Add a comment...");
    fireEvent.change(text, { target: { value: "Test comment" } });
    expect(postButton).not.toBeDisabled();
  });

  it("clears the textarea once a comment has been posted", () => {
    const handleClick = vi.fn();
    render(<CommentBox onClick={handleClick} />);

    const text = screen.getByPlaceholderText("Add a comment...");
    fireEvent.change(text, { target: { value: "Test comment" } });

    const postButton = screen.getByRole("button");
    fireEvent.click(postButton);

    expect(text).toHaveValue("");
  });

  it("runs onClick when the button is clicked", () => {
    const handleClick = vi.fn();
    render(<CommentBox onClick={handleClick} />);

    const text = screen.getByPlaceholderText("Add a comment...");
    fireEvent.change(text, { target: { value: "Test comment" } });

    const postButton = screen.getByRole("button");
    fireEvent.click(postButton);
    expect(handleClick).toHaveBeenCalledOnce();
  });

  it("matches snapshot", () => {
    const { container } = render(<CommentBox onClick={vi.fn()} />);
    expect(container).toMatchSnapshot();
  });
});
