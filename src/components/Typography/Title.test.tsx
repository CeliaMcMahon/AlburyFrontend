import "@testing-library/jest-dom/vitest";
import { describe, expect, it } from "vitest";
import { Title } from "./Title";
import { render } from "@testing-library/react";

describe("Title", () => {
  it("renders", () => {
    //simple smoke test
    render(<Title>Test</Title>);
  });

  it("renders children", () => {
    const { getByText } = render(<Title>Test</Title>);
    expect(getByText("Test")).toBeInTheDocument();
  });

  //snapshot test
  it("matches snapshot", () => {
    const { container } = render(<Title>Test</Title>);
    expect(container).toMatchSnapshot();
  });

  it("applies the correct size class to the title", () => {
    const { container } = render(<Title>Test</Title>);
    const title = container.querySelector("div");
    expect(title).toHaveClass("text-2xl");
  });
});
