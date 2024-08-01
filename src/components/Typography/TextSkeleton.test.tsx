import "@testing-library/jest-dom/vitest";
import { describe, expect, it } from "vitest";
import { TextSkeleton } from "./TextSkeleton";
import { render } from "@testing-library/react";

describe("TextSkeleton", () => {
  it("renders", () => {
    //simple smoke test
    render(<TextSkeleton length={10} />);
  });

  it("renders children", () => {
    const { getByTextSkeleton } = render(<TextSkeleton length={10} />);
    expect(getByTextSkeleton("Test")).toBeInTheDocument();
  });

  //snapshot test
  it("matches snapshot", () => {
    const { container } = render(<TextSkeleton length={10} />);
    expect(container).toMatchSnapshot();
  });

  it("applies the correct size class to the textSkeleton", () => {
    const { container } = render(<TextSkeleton length={10} />);
    const textSkeleton = container.querySelector("div");
    expect(textSkeleton).toHaveClass("textSkeleton-normal");
  });
});
