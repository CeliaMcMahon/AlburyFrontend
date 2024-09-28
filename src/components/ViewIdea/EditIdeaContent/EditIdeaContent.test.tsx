import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { EditIdeaContent } from "./EditIdeaContent";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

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
    ideaId: "",
    createdDate: new Date(),
    approvalDate: new Date(),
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
const mockValidateFields = vi.fn();
const mockButtons = <button>Edit</button>;

describe("EditIdeaContent", () => {
  it("renders without crashing", () => {
    render(
      <QueryClientProvider client={new QueryClient()}>
        <EditIdeaContent
          idea={mockIdea}
          isAdmin={true}
          buttons={mockButtons}
          onInputChange={mockOnInputChange}
          comments={<div>Comment Section</div>}
          commentCount={3}
          userId={""}
          handleVote={() => {}}
          validateFields={mockValidateFields}
        />
      </QueryClientProvider>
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
      <QueryClientProvider client={new QueryClient()}>
        <EditIdeaContent
          idea={mockIdea}
          isAdmin={true}
          buttons={mockButtons}
          onInputChange={mockOnInputChange}
          handleVote={() => {}}
          userId={""}
          validateFields={mockValidateFields}
        />
      </QueryClientProvider>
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
      <QueryClientProvider client={new QueryClient()}>
        <EditIdeaContent
          idea={mockIdea}
          isAdmin={false}
          buttons={mockButtons}
          onInputChange={mockOnInputChange}
          handleVote={() => {}}
          userId={""}
          validateFields={mockValidateFields}
        />
      </QueryClientProvider>
    );

    // Admin sections should not be in the document
    expect(
      screen.queryByText("Additional Information")
    ).not.toBeInTheDocument();
    expect(screen.queryByText("Progress Update")).not.toBeInTheDocument();
    expect(screen.queryByText("Innovation Metric")).not.toBeInTheDocument();
    expect(screen.queryByText("Key Stakeholders")).not.toBeInTheDocument();
    expect(screen.queryByText("Strategy Alignment")).not.toBeInTheDocument();
  });

  it("shows validation error messages when fields are missing", () => {
    render(
      <QueryClientProvider client={new QueryClient()}>
        <EditIdeaContent
          idea={{ ...mockIdea, name: "", benefit: "" }} // Ensure required fields are empty
          isAdmin={true}
          buttons={mockButtons}
          onInputChange={mockOnInputChange}
          comments={<div>Comment Section</div>}
          commentCount={3}
          userId={""}
          handleVote={() => {}}
          validateFields={mockValidateFields}
        />
      </QueryClientProvider>
    );
  
    // Expect validation errors to appear
    expect(screen.getAllByText("This field is required.").length).toBeGreaterThan(0); // Should appear for name, benefit, and other fields
  });  

  it("calls validateFields during rendering", () => {
    render(
      <QueryClientProvider client={new QueryClient()}>
        <EditIdeaContent
          idea={mockIdea}
          isAdmin={true}
          buttons={mockButtons}
          onInputChange={mockOnInputChange}
          handleVote={() => {}}
          userId={""}
          validateFields={mockValidateFields}
        />
      </QueryClientProvider>
    );

    // Ensure the validation function is called during render
    expect(mockValidateFields).toHaveBeenCalled();
  });

  // Snapshot test
  it("matches the snapshot", () => {
    const { asFragment } = render(
      <QueryClientProvider client={new QueryClient()}>
        <EditIdeaContent
          idea={mockIdea}
          isAdmin={true}
          buttons={mockButtons}
          onInputChange={mockOnInputChange}
          comments={<div>Comment Section</div>}
          commentCount={3}
          userId={""}
          handleVote={() => {}}
          validateFields={mockValidateFields}
        />
      </QueryClientProvider>
    );

    // Take a snapshot of the rendered output
    expect(asFragment()).toMatchSnapshot();
  });
});