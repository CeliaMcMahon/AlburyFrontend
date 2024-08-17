import "@testing-library/jest-dom/vitest";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import IdeaHeader from "./IdeaHeader";

const onBackMock = vi.fn();
const onUpvoteMock = vi.fn();
const onDownVoteMock = vi.fn();
const onIdeaVoteMock = vi.fn();

const dummyIdeaHeader = {
  upvotes: 2,
  downVotes: 4,
  ideaScore: 6,
  hasUpvoted: false,
  hasDownVoted: false,
  hasIdeaVoted: false,
  onBack: onBackMock,
  onUpvote: onUpvoteMock,
  onDownVote: onDownVoteMock,
  onIdeaVote: onIdeaVoteMock,
};

describe("IdeaHeader", () => {
  beforeEach(() => {
    onBackMock.mockClear();
    onUpvoteMock.mockClear();
    onDownVoteMock.mockClear();
    onIdeaVoteMock.mockClear();
  });

  it("renders", () => {
    render(<IdeaHeader {...dummyIdeaHeader} />);
  });

  it("renders Back button", () => {
    const { getByText } = render(<IdeaHeader {...dummyIdeaHeader} />);
    expect(getByText("Back to All Ideas")).toBeInTheDocument();
  });

  it("renders Upvote count", () => {
    const { getByText } = render(
      <IdeaHeader {...dummyIdeaHeader} upvotes={2} />
    );
    expect(getByText("2")).toBeInTheDocument();
  });

  it("renders DownVote count", () => {
    const { getByText } = render(
      <IdeaHeader {...dummyIdeaHeader} downVotes={4} />
    );
    expect(getByText("4")).toBeInTheDocument();
  });

  it("renders IdeaVote count", () => {
    const { getByText } = render(
      <IdeaHeader {...dummyIdeaHeader} ideaScore={6} />
    );
    expect(getByText("6")).toBeInTheDocument();
  });

  it("calls onUpvote when Upvote button is clicked", () => {
    render(<IdeaHeader {...dummyIdeaHeader} />);

    fireEvent.click(screen.getByTestId("thumbs-up"));
    expect(onUpvoteMock).toHaveBeenCalledTimes(1);
  });

  it("calls onDownVote when DownVote button is clicked", () => {
    render(<IdeaHeader {...dummyIdeaHeader} />);

    fireEvent.click(screen.getByTestId("thumbs-down"));
    expect(onDownVoteMock).toHaveBeenCalledTimes(1);
  });

  it("calls onIdeaVote when IdeaVote button is clicked", () => {
    render(<IdeaHeader {...dummyIdeaHeader} />);

    fireEvent.click(screen.getByTestId("lightbulb"));
    expect(onIdeaVoteMock).toHaveBeenCalledTimes(1);
  });


  it("matches snapshot", () => {
    const { container } = render(<IdeaHeader {...dummyIdeaHeader} />);
    expect(container).toMatchSnapshot();
  });
});