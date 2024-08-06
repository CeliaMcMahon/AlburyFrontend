import "@testing-library/jest-dom/vitest";
import { describe, expect, it } from "vitest";
import { TitleSkeleton } from "./TitleSkeleton";
import { render } from "@testing-library/react";

describe("TitleSkeleton", () => {
  it("renders", () => {
    //simple smoke test
    render(<TitleSkeleton length={10} />);
  });

  //snapshot test
  it("matches snapshot", () => {
    const { container } = render(<TitleSkeleton length={10} />);
    expect(container).toMatchSnapshot();
  });
});
