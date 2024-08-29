import { render, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import SubmitAnIdeaForm from "./SubmitAnIdea";
import { showErrorToast } from "../../../utils/Toast";
import { describe, expect, it, vi } from "vitest";
import '@testing-library/jest-dom';

// Mock the toast functions
vi.mock("../../../utils/Toast", () => ({
  showSuccessToast: vi.fn(),
  showErrorToast: vi.fn(),
}));

describe("SubmitAnIdeaForm", () => {
  it("renders the form without crashing", () => {
    const { getByText } = render(
      <MemoryRouter>
        <SubmitAnIdeaForm isAdmin={true} />
      </MemoryRouter>
    );
    expect(getByText("Submit an idea")).toBeInTheDocument();
  });

  it("shows an error toast if required fields are missing on submit", async () => {
    const { getByText } = render(
      <MemoryRouter>
        <SubmitAnIdeaForm isAdmin={true} />
      </MemoryRouter>
    );

    const submitButton = getByText("Submit");
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(showErrorToast).toHaveBeenCalledWith("Please complete all required fields.");
    });
  });

  it("matches the snapshot", () => {
    const { asFragment } = render(
      <MemoryRouter>
        <SubmitAnIdeaForm isAdmin={true} />
      </MemoryRouter>
    );
    expect(asFragment()).toMatchSnapshot();
  });

  // TO DO: it navigates to the home page and then shows toast message and api call work
});
