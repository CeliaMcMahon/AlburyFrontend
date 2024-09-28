import { render, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import SubmitAnIdeaForm from "./SubmitAnIdea";
import { showErrorToast } from "../../../utils/Toast";
import { describe, expect, it, vi } from "vitest";
import "@testing-library/jest-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

// Mock the toast functions
vi.mock("../../../utils/Toast", () => ({
  showSuccessToast: vi.fn(),
  showErrorToast: vi.fn(),
}));

// Mocking hooks
vi.mock("../../../hooks/Auth/useUser", () => ({
  default: () => ({ user: { username: "testuser", id: "user-123" }, isAdmin: false }),
}));

vi.mock("../../../hooks/Auth/useAllUsers", () => ({
  default: () => ({ users: [], isLoading: false }),
}));

vi.mock("../../../hooks/Ideas/usecreateIdea", () => ({
  useCreateIdea: () => ({
    createIdea: vi.fn(),
    isPending: false,
    isError: false,
    error: null,
  }),
}));

describe("SubmitAnIdeaForm", () => {
  const renderComponent = () => {
    return render(
      <QueryClientProvider client={new QueryClient()}>
        <MemoryRouter>
          <SubmitAnIdeaForm />
        </MemoryRouter>
      </QueryClientProvider>
    );
  };

  it("renders the form without crashing", () => {
    const { getByText } = renderComponent();
    expect(getByText("Submit an idea")).toBeInTheDocument();
  });

  it("shows an error toast if required fields are missing on submit", async () => {
    const { getByText } = renderComponent();

    const submitButton = getByText("Submit");
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(showErrorToast).toHaveBeenCalledWith(
        "Please complete all required fields."
      );
    });
  });

  it("matches the snapshot", () => {
    const { asFragment } = renderComponent();
    expect(asFragment()).toMatchSnapshot();
  });
});
