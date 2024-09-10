import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { describe, it, expect } from "vitest";
import IntroSection from "./IntroSection";

describe("IntroSection Component", () => {
  it("displays the correct introduction text", () => {
    render(<IntroSection>Test Text</IntroSection>);
    expect(screen.getByText("Test Text")).toBeInTheDocument();
  });

  it("renders the submit button", () => {
    render(<IntroSection>Text</IntroSection>);
    expect(screen.getByRole("button")).toBeInTheDocument();
  });

  it("applies the correct size class to the text", () => {
    render(<IntroSection textSize="lg">Test Text</IntroSection>)
    const textElement = screen.getByText("Test Text");
    expect(textElement.parentElement).toHaveClass("text-lg");//size class for 'lg'
  });

  it("matches snapshot", () => {
    const { container } = render(<IntroSection>Text</IntroSection>);
    expect(container).toMatchSnapshot();
  });
});
