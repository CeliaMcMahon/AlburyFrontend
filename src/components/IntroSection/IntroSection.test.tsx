import { fireEvent, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { describe, it, expect, vi } from "vitest";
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

  it("runs the onClick when the button is clicked", () => {
    //??????
  });

  it("matches snapshot", () => {
    const { container } = render(<IntroSection>Text</IntroSection>);
    expect(container).toMatchSnapshot();
  });
});
