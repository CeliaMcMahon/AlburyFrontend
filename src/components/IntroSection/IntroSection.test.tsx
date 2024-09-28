import { render, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import "@testing-library/jest-dom";
import { describe, it, expect } from "vitest";
import IntroSection from "./IntroSection";

describe("IntroSection Component", () => {
  it("displays the correct introduction text", () => {
    render(
      <BrowserRouter>
        <IntroSection>Test Text</IntroSection>
      </BrowserRouter>
    );
    expect(screen.getByText("Test Text")).toBeInTheDocument();
  });

  it("renders the submit button", () => {
    render(
      <BrowserRouter>
        <IntroSection>Text</IntroSection>
      </BrowserRouter>
    );
    expect(screen.getByRole("button")).toBeInTheDocument();
  });

  it("applies the correct size class to the text", () => {
    render(
      <BrowserRouter>
        <IntroSection textSize="lg">Test Text</IntroSection>
      </BrowserRouter>
    );
    const textElement = screen.getByText("Test Text");
    expect(textElement.parentElement).toHaveClass("text-lg"); //size class for 'lg'
  });

  it("matches snapshot", () => {
    const { container } = render(
      <BrowserRouter>
        <IntroSection>Text</IntroSection>
      </BrowserRouter>
    );
    expect(container).toMatchSnapshot();
  });
});
