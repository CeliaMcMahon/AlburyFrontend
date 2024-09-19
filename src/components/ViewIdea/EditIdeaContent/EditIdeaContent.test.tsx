import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import {EditIdeaContent} from "./EditIdeaContent";

// Mock idea object as you provided
const mockIdea = {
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

// Dummy props
const mockOnInputChange = vi.fn();
const mockButtons = <button>Edit</button>;

describe("EditIdeaContent", () => {
  it("renders without crashing", () => {
    render(
      <EditIdeaContent
        idea={mockIdea}
        isAdmin={true}
        buttons={mockButtons}
        onInputChange={mockOnInputChange}
        comments={<div>Comment Section</div>}
        commentCount={3} userId={""} 
        handleVote={()=>{}}
      />
    );

    // Check if title input exists
    expect(screen.getByDisplayValue("Sample Idea")).toBeInTheDocument();
    // Check if description input exists
    expect(screen.getByDisplayValue("Sample Description")).toBeInTheDocument();
    // Check if benefit input exists
    expect(screen.getByDisplayValue("Sample Benefit")).toBeInTheDocument();
  });

  it("renders admin-only sections if isAdmin is true", () => {
    render(
      <EditIdeaContent
        idea={mockIdea}
        isAdmin={true}
        buttons={mockButtons}
        onInputChange={mockOnInputChange}
        handleVote={() => { } } 
        userId={""}      />
    );

    // Check for 'Additional Information' section
    expect(screen.getByText("Additional Information")).toBeInTheDocument();
    expect(screen.getByText("Progress Update")).toBeInTheDocument();
    expect(screen.getByText("Innovation Metric")).toBeInTheDocument();
    expect(screen.getByText("Key Stakeholders")).toBeInTheDocument();
    expect(screen.getByText("Strategy Alignment")).toBeInTheDocument();
  });

  it("hides admin-only sections if isAdmin is false", () => {
    render(
      <EditIdeaContent
        idea={mockIdea}
        isAdmin={false}
        buttons={mockButtons}
        onInputChange={mockOnInputChange}
        handleVote={() => { } } 
        userId={""}      
      />
    );

    // Admin sections should not be in the document
    expect(screen.queryByText("Additional Information")).not.toBeInTheDocument();
    expect(screen.queryByText("Progress Update")).not.toBeInTheDocument();
    expect(screen.queryByText("Innovation Metric")).not.toBeInTheDocument();
    expect(screen.queryByText("Key Stakeholders")).not.toBeInTheDocument();
    expect(screen.queryByText("Strategy Alignment")).not.toBeInTheDocument();
  });


  // You can add more tests if necessary...
});
