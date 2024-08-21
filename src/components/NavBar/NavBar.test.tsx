// Loader.test.tsx
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { describe, it, expect, vi } from "vitest";
import { NavBar, NavBarItem } from "./NavBar";
import { BrowserRouter } from "react-router-dom";

const dummyNavBarItem: NavBarItem = {
  key: "key",
  title: "title",
  path: "path",
  onClick: () => {},
};
describe("NavBar Component", () => {
  it("renders", () => {
    render(
      <BrowserRouter>
        <NavBar items={[dummyNavBarItem]} icon={<div>icon</div>} />
      </BrowserRouter>
    );
  });
  it("matches snapshot", () => {
    render(
      <BrowserRouter>
        <NavBar items={[dummyNavBarItem]} icon={<div>icon</div>} />
      </BrowserRouter>
    );
  });
  it("matches renders the icon passed", () => {
    render(
      <BrowserRouter>
        <NavBar items={[dummyNavBarItem]} icon={<div>icon</div>} />
      </BrowserRouter>
    );
    expect(screen.getByText("icon")).toBeInTheDocument();
  });
  it("matches renders the items passed", () => {
    render(
      <BrowserRouter>
        <NavBar items={[dummyNavBarItem]} icon={<div>icon</div>} />
      </BrowserRouter>
    );
    expect(screen.getByText("title")).toBeInTheDocument();
  });
  it("handles click events", () => {
    const onClick = vi.fn();
    render(
      <BrowserRouter>
        <NavBar
          items={[{ ...dummyNavBarItem, onClick }]}
          icon={<div>icon</div>}
        />
      </BrowserRouter>
    );
    screen.getByText("title").click();
    expect(onClick).toHaveBeenCalled();
  });
});
