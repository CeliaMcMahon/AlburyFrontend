import "@testing-library/jest-dom/vitest";
import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import Comment from "./Comment";

const dummyComment: {
  name: string;
  id: string;
  timePosted: Date;
  message: string;
} = {
  name: "Test Name",
  id: "test_id",
  timePosted: new Date(),
  message: "Test Message",
};

describe("CommentComponent", () => {
  it("renders", () => {
    render(<Comment {...dummyComment} />);
  });

  it("renders Header", () => {
    const { getByText } = render(<Comment {...dummyComment} />);
    expect(getByText("Test Name")).toBeInTheDocument();
  });

  it("renders Timestamp", () => {
    const { getByText } = render(<Comment {...dummyComment} />);
    expect(getByText("just now")).toBeInTheDocument();
  });

  it("renders Message", () => {
    const { getByText } = render(<Comment {...dummyComment} />);
    expect(getByText("Test Message")).toBeInTheDocument();
  });
});
