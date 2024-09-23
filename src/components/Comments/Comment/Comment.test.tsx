import "@testing-library/jest-dom/vitest";
import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import Comment from "./Comment";

const dummyComment: {
  id: string;
  name: string;
  userId: string;
  timePosted: Date;
  message: string;
} = {
  id: "test_id",
  name: "Test Name",
  userId: "testUserID",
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

  it("matches snapshot", () => {
    const { container } = render(<Comment {...dummyComment} />);
    expect(container).toMatchSnapshot();
  });  
});
