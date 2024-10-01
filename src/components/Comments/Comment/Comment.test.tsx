import "@testing-library/jest-dom/vitest";
import { describe, expect, it, Mock, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Comment from "./Comment";
import useUsername from "../../../hooks/Auth/useUsername";

// Mocking useUsername
vi.mock("../../../hooks/Auth/useUsername");

// Mocking timeago-react to control relative time output
vi.mock("timeago-react", () => ({
  __esModule: true,
  default: ({ datetime }: { datetime: Date }) => {
    // You can return whatever mock value you'd like, depending on your test case
    return <time>{new Date(datetime).getFullYear() === 2022 ? "1 year ago" : "2 years ago"}</time>;
  },
}));

// Dummy comment data with userId
const dummyComment: {
  id: string;
  userId: string;
  ideaId: string;
  timePosted: Date;
  message: string;
} = {
  id: "test_id",
  userId: "test-user-id",
  ideaId: "test-idea-id",
  timePosted: new Date("2022-01-01T00:00:00Z"), // Fixed date
  message: "Test Message",
};

// Utility function to wrap components with QueryClientProvider
const renderWithQueryClient = (ui: React.ReactElement) => {
  const queryClient = new QueryClient();
  return render(
    <QueryClientProvider client={queryClient}>
      {ui}
    </QueryClientProvider>
  );
};

describe("CommentComponent", () => {

  it("renders loading state for username", () => {
    // Mock the loading state for useUsername
    (useUsername as Mock).mockReturnValue({
      isLoading: true,
      username: null,
    });

    renderWithQueryClient(<Comment {...dummyComment} />);
    
    // Check that the loading state renders as "-"
    expect(screen.getByText("-")).toBeInTheDocument();
  });

  it("renders resolved username", async () => {
    // Mock the resolved state for useUsername
    (useUsername as Mock).mockReturnValue({
      isLoading: false,
      username: "Test User",
    });

    renderWithQueryClient(<Comment {...dummyComment} />);

    // Wait for the username to appear
    await waitFor(() => expect(screen.getByText("Test User")).toBeInTheDocument());
  });

  it("renders Timestamp correctly", () => {
    // Mock the resolved state for useUsername
    (useUsername as Mock).mockReturnValue({
      isLoading: false,
      username: "Test User",
    });

    renderWithQueryClient(<Comment {...dummyComment} />);
    
    // Check that the mocked "1 year ago" string is rendered based on the mock
    expect(screen.getByText("1 year ago")).toBeInTheDocument();
  });

  it("renders Message", () => {
    (useUsername as Mock).mockReturnValue({
      isLoading: false,
      username: "Test User",
    });

    renderWithQueryClient(<Comment {...dummyComment} />);
    expect(screen.getByText("Test Message")).toBeInTheDocument();
  });

  it("matches snapshot", () => {
    (useUsername as Mock).mockReturnValue({
      isLoading: false,
      username: "Test User",
    });

    const { container } = renderWithQueryClient(<Comment {...dummyComment} />);
    expect(container).toMatchSnapshot();
  });
});
