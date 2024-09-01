import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ViewIdeaContent } from "./ViewIdeaContent";
import { Idea } from "../ViewIdea";

const mockIdea: Idea = {
  name: "Sample Idea",
  description: "Sample Description",
  benefit: "Sample Benefit",
  userId: "user123",
  createdDate: new Date(),
  towards2050Ids: [],
  successPillarIds: [],
  impactIds: [],
  ideatorClusterId: "",
  stageId: "",
  innovationMetric: "",
  innovationScore: 0,
  approval: {
    id: "",
    createdDate: new Date(),
    isApproved: false,
    userId: "",
  },
  id: "",
  progressUpdate: "",
  keyStakeholders: "",
  strategyAlignment: "",
  votes: [],
  comments: [],
};

describe("ViewIdeaContent", () => {
  it("renders the idea's name, description, and benefit", () => {
    render(
      <ViewIdeaContent
        idea={mockIdea}
        buttons={<div>Buttons Here</div>}
        isAdmin={false}
        comments={<div>Comments Here</div>}
        commentCount={5}
         handleVote={() => {}}
         userId=""
         
      />
    );

    expect(screen.getByText("Sample Idea")).toBeInTheDocument();
    expect(screen.getByText("Sample Description")).toBeInTheDocument();
    expect(screen.getByText("Sample Benefit")).toBeInTheDocument();
  });

  it("renders admin fields when isAdmin is true", () => {
    render(
      <ViewIdeaContent
        idea={mockIdea}
        buttons={<div>Buttons Here</div>}
        isAdmin={true}
        comments={<div>Comments Here</div>}
        commentCount={5}
        handleVote={() => {}}
         userId=""
      />

    );

    expect(screen.getByText("Progress Update")).toBeInTheDocument();
    expect(screen.getByText("Innovation Metric")).toBeInTheDocument();
    expect(screen.getByText("Key Stakeholders")).toBeInTheDocument();
    expect(screen.getByText("Strategy Alignment")).toBeInTheDocument();
  });

  it("hides admin fields when isAdmin is false", () => {
    render(
      <ViewIdeaContent
        idea={mockIdea}
        buttons={<div>Buttons Here</div>}
        isAdmin={false}
        comments={<div>Comments Here</div>}
        commentCount={5}
        handleVote={() => {}}
         userId=""
      />
    );

    expect(screen.queryByText("Progress Update")).toBeNull();
    expect(screen.queryByText("Innovation Metric")).toBeNull();
    expect(screen.queryByText("Key Stakeholders")).toBeNull();
    expect(screen.queryByText("Strategy Alignment")).toBeNull();
  });
});
