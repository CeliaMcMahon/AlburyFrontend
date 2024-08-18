import { render, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import SubmitAnIdeaForm from "./SubmitAnIdea";
import { showSuccessToast, showErrorToast } from "../../../utils/Toast";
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

  it("shows a success toast when the form is submitted with all required fields", async () => {
    const { getByText, getByPlaceholderText } = render(
      <MemoryRouter>
        <SubmitAnIdeaForm isAdmin={true} />
      </MemoryRouter>
    );

    // Fill in the required fields
    fireEvent.change(getByPlaceholderText("Describe the benefit from this idea. For example, financial saving, time saving, sustainability/environmental and/or wellbeing."), {
        target: { value: "Test Benefit Description" },
      });
  
      fireEvent.change(getByText("Subject").closest("input")!, {
        target: { value: "Test Subject" },
      });
  
      fireEvent.click(getByText("Submit"));
  
      await waitFor(() => {
        expect(showSuccessToast).toHaveBeenCalledWith(
          "Thank you! Your idea has been submitted. It will appear in the list once it has been approved."
        );
      });
    });
  });