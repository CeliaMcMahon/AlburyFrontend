import "@testing-library/jest-dom/vitest";
import { describe, expect, it } from "vitest";
import { SubTitle } from "./SubTitle";
import { render } from "@testing-library/react";

describe("Subtitle", () => {
  it("renders", () => {
    //simple smoke test
    render(<SubTitle>Test</SubTitle>);
  });

  it("renders children", () => {
    const { getByText } = render(<SubTitle>Test</SubTitle>);
    expect(getByText("Test")).toBeInTheDocument();
  });

  //snapshot test
  it("matches snapshot", () => {
    const { container } = render(<SubTitle>Test</SubTitle>);
    expect(container).toMatchSnapshot();
  });

  it("applies the correct size class to the subtitle", () => {
    const { container } = render(<SubTitle>Test</SubTitle>);
    const subtitle = container.querySelector("div");
    expect(subtitle).toHaveClass("text-base");
  });
});
