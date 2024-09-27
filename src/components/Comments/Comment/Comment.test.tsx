import "@testing-library/jest-dom/vitest";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { render } from "@testing-library/react";
import Comment from "./Comment";

const dummyComment: {
  id: string;
  name: string;
  timePosted: Date;
  message: string;
} = {
  id: "test_id",
  name: "Test Name",
  timePosted: new Date(),
  message: "Test Message",
};

describe("CommentComponent", () => {

  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
  })
  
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
    const date = new Date(2024,1,1,1)
    vi.setSystemTime(date)

    const { container } = render(<Comment {...dummyComment} timePosted={date} />);
    expect(container).toMatchSnapshot();
  });  
});
