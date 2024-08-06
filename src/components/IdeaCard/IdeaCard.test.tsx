import "@testing-library/jest-dom/vitest";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render } from "@testing-library/react";
import { IdeaCard } from "./IdeaCard";

// dummy idea we will use for testing
const dummyIdea: {
  title: string;
  body: string;
  upvotes: number;
  downVotes: number;
  onClick: () => void;
  commentCount: number;
  ideaScore?: number;
  asignee?: string;
} = {
  title: "Test Title",
  body: "Test Body",
  upvotes: 1,
  commentCount: 2,
  downVotes: 3,
  asignee: "Test Assignee",
  onClick: () => {},
  ideaScore: 4,
};
describe("IdeaCard", () => {
  it("renders", () => {
    //simple smoke test
    render(<IdeaCard {...dummyIdea} />);
  });

  it("renders Title", () => {
    const { getByText } = render(<IdeaCard {...dummyIdea} />);
    expect(getByText("Test Title")).toBeInTheDocument();
  });

  it("renders Body", () => {
    const { getByText } = render(<IdeaCard {...dummyIdea} />);
    expect(getByText("Test Body")).toBeInTheDocument();
  });

  it("renders upvotes", () => {
    const { getByText } = render(<IdeaCard {...dummyIdea} />);
    expect(getByText("1")).toBeInTheDocument();
  });

  it("renders comment count", () => {
    const { getByText } = render(<IdeaCard {...dummyIdea} />);
    expect(getByText("2")).toBeInTheDocument();
  });

  it("renders downvotes", () => {
    const { getByText } = render(<IdeaCard {...dummyIdea} />);
    expect(getByText("3")).toBeInTheDocument();
  });

  it("renders idea score", () => {
    const { getByText } = render(<IdeaCard {...dummyIdea} />);
    expect(getByText("4")).toBeInTheDocument();
  });

  it("renders asignee", () => {
    const { getByText } = render(<IdeaCard {...dummyIdea} />);
    expect(getByText("Test Assignee")).toBeInTheDocument();
  });

  //snapshot test
  it("matches snapshot", () => {
    const { container } = render(<IdeaCard {...dummyIdea} />);
    expect(container).toMatchSnapshot();
  });

  it("runs on click when clicked", () => {
    const onClick = vi.fn();
    const { getByText } = render(<IdeaCard {...dummyIdea} onClick={onClick} />);
    fireEvent.click(getByText("Test Title"));
    expect(onClick).toHaveBeenCalled();
  });

  it("doesnt render asignee when not present", () => {
    const { queryByText } = render(
      <IdeaCard {...dummyIdea} asignee={undefined} />
    );
    expect(queryByText("Test Assignee")).not.toBeInTheDocument();
  });

  it("doesnt render idea score when not present", () => {
    const { queryByText } = render(
      <IdeaCard {...dummyIdea} ideaScore={undefined} />
    );
    expect(queryByText("4")).not.toBeInTheDocument();
  });
});
