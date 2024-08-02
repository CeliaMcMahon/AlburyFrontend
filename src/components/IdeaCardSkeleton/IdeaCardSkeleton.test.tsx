import "@testing-library/jest-dom/vitest";
import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import { IdeaCardSkeleton } from "./IdeaCardSkeleton";

describe("IdeaCardSkeleton", () => {
  it("renders", () => {
    //simple smoke test
    render(<IdeaCardSkeleton />);
  });

  //snapshot test
  it("matches snapshot", () => {
    const { container } = render(<IdeaCardSkeleton />);
    expect(container).toMatchSnapshot();
  });
});
