import "@testing-library/jest-dom/vitest";
import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import IdeaHeader from "./IdeaHeader";

const dummyIdeaHeader: {
  upvotes: number;
  downVotes: number;
  ideaScore: number;
  hasUpvoted: boolean;
  hasDownVoted: boolean;
  hasIdeaVoted: boolean;
} = {
  upvotes: 2,
  downVotes: 4,
  ideaScore: 6,
  hasUpvoted: false,
  hasDownVoted: false,
  hasIdeaVoted: false,
};

describe("IdeaHeader", () => {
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

  it("updates Upvote count", () => {
    const { getByText } = render(
      <IdeaHeader {...dummyIdeaHeader} upvotes={8} />
    );
    expect(getByText("8")).toBeInTheDocument();

    fireEvent.click(screen.getByTestId("thumbs-up"));
    expect(getByText("9")).toBeInTheDocument();
  });

  it("updates DownVote count", () => {
    const { getByText } = render(
      <IdeaHeader {...dummyIdeaHeader} downVotes={10} />
    );
    expect(getByText("10")).toBeInTheDocument();

    fireEvent.click(screen.getByTestId("thumbs-down"));
    expect(getByText("11")).toBeInTheDocument();
  });

  it("updates IdeaVote count", () => {
    const { getByText } = render(
      <IdeaHeader {...dummyIdeaHeader} ideaScore={12} />
    );
    expect(getByText("12")).toBeInTheDocument();

    fireEvent.click(screen.getByTestId("lightbulb"));
    expect(getByText("13")).toBeInTheDocument();
  });

  //checking what happens when you vote with a vote already active, either clicking upvote then downvote, or downvote twice
  it("handles voting collisions", () => {
    const { getByText } = render(
      <IdeaHeader {...dummyIdeaHeader} upvotes={14} downVotes={18} />
    );
    expect(getByText("14")).toBeInTheDocument();
    expect(getByText("18")).toBeInTheDocument();

    fireEvent.click(screen.getByTestId("thumbs-up"));
    expect(getByText("15")).toBeInTheDocument();
    expect(getByText("18")).toBeInTheDocument();

    fireEvent.click(screen.getByTestId("thumbs-down"));
    expect(getByText("14")).toBeInTheDocument();
    expect(getByText("19")).toBeInTheDocument();

    fireEvent.click(screen.getByTestId("thumbs-down"));
    expect(getByText("14")).toBeInTheDocument();
    expect(getByText("18")).toBeInTheDocument();
  });


  it("matches snapshot", () => {
    const { container } = render(<IdeaHeader {...dummyIdeaHeader} />);
    expect(container).toMatchSnapshot();
  });
});
