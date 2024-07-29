import React from "react";
import { describe, test } from "vitest";
import { render } from "@testing-library/react";
import App from "./App";

describe("React App Main App component", () => {
  test("renders", () => {
    render(<App />);
  });
});
