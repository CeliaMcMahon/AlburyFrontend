import "@testing-library/jest-dom/vitest";
import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import Comment from "./Comment";

const dummyComment: {
  name: string;
  id: string;
  timePosted: number;
  message: string;
} = {
  name: "Test Name",
  id: "test_id",
  timePosted: Date.now(),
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
  
  it("renders past Timestamp", () => {
    //3,600,000 milliseconds => 3,600 seconds => 60 minutes => 1 hour
    const { getByText } = render(<Comment {...dummyComment} timePosted = {(Date.now() - 3600000)} />);
    expect(getByText("1 hour ago")).toBeInTheDocument();
  });

  it("renders Message", () => {
    const { getByText } = render(<Comment {...dummyComment} />);
    expect(getByText("Test Message")).toBeInTheDocument();
  });
});
