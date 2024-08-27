import "@testing-library/jest-dom/vitest";
import { describe, expect, it } from "vitest";
import { TextSkeleton } from "./TextSkeleton";
import { render } from "@testing-library/react";

describe("TextSkeleton", () => {
  it("renders", () => {
    //simple smoke test
    render(<TextSkeleton length={10} />);
  });

  //snapshot test
  it("matches snapshot", () => {
    const { container } = render(<TextSkeleton length={10} />);
    expect(container).toMatchSnapshot();
  });
});
