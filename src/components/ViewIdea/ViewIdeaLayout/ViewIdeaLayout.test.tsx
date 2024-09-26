import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ViewIdeaLayout } from "./ViewIdeaLayout";

describe("ViewIdeaLayout", () => {
  it("renders main column content", () => {
    render(
      <ViewIdeaLayout
        sideBarContent={<div>SideBar Content</div>}
        mainColumnContent={<div>Main Column Content</div>}
        commentCount={0}
      />
    );

    expect(screen.getByText("Main Column Content")).toBeInTheDocument();
  });

  it("renders sidebar content", () => {
    render(
      <ViewIdeaLayout
        sideBarContent={<div>SideBar Content</div>}
        mainColumnContent={<div>Main Column Content</div>}
        commentCount={0}
      />
    );

    expect(screen.getByText("SideBar Content")).toBeInTheDocument();
  });

  it("renders comments and comment count when provided", () => {
    render(
      <ViewIdeaLayout
        sideBarContent={<div>SideBar Content</div>}
        mainColumnContent={<div>Main Column Content</div>}
        comments={<div>Sample Comment</div>}
        commentCount={5}
      />
    );

    expect(screen.getByText("Comments (5)")).toBeInTheDocument();
    expect(screen.getByText("Sample Comment")).toBeInTheDocument();
  });

  it("does not render comments section when no comments or comment count", () => {
    render(
      <ViewIdeaLayout
        sideBarContent={<div>SideBar Content</div>}
        mainColumnContent={<div>Main Column Content</div>}
      />
    );

    expect(screen.queryByText("Comments")).toBeNull();
  });
});
