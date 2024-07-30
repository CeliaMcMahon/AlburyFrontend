import "@testing-library/jest-dom/vitest";
import { describe, expect, it } from "vitest";
import { Text } from "./Text";
import { render } from "@testing-library/react";

describe("Text", () => {
  it("renders", () => {
    //simple smoke test
    render(<Text>Test</Text>);
  });

  it("renders children", () => {
    const { getByText } = render(<Text>Test</Text>);
    expect(getByText("Test")).toBeInTheDocument();
  });

  //snapshot test
  it("matches snapshot", () => {
    const { container } = render(<Text>Test</Text>);
    expect(container).toMatchSnapshot();
  });

  it("applies the correct size class to the text", () => {
    const { container } = render(<Text>Test</Text>);
    const text = container.querySelector("div");
    expect(text).toHaveClass("text-normal");
  });
});
