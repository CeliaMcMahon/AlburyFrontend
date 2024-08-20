import "@testing-library/jest-dom/vitest";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render } from "@testing-library/react";
import Modal from "./Modal";

const dummyModalProps = {
  header: "Test Header",
  body: "Test Body",
  submitButtonText: "Test Submit",
  cancelButtonText: "Test Cancel",
  onSubmit: vi.fn(),
  onCancel: vi.fn(),
  showModal: true,
  submitButtonSize: "lg" as const,
  cancelButtonSize: "lg" as const,
  submitButtonTextSize: "lg" as const,
  cancelButtonTextSize: "lg" as const,
};

describe("ModalComponent", () => {
  it("renders without crashing", () => {
    render(<Modal {...dummyModalProps} />);
  });

  it("renders Header", () => {
    const { getByText } = render(<Modal {...dummyModalProps} />);
    expect(getByText("Test Header")).toBeInTheDocument();
  });

  it("renders Body", () => {
    const { getByText } = render(<Modal {...dummyModalProps} />);
    expect(getByText("Test Body")).toBeInTheDocument();
  });

  it("renders Submit Button", () => {
    const { getByText } = render(<Modal {...dummyModalProps} />);
    expect(getByText("Test Submit")).toBeInTheDocument();
  });

  it("renders Cancel Button", () => {
    const { getByText } = render(<Modal {...dummyModalProps} />);
    expect(getByText("Test Cancel")).toBeInTheDocument();
  });

  it("calls onSubmit when Submit button is clicked", () => {
    const { getByText } = render(<Modal {...dummyModalProps} />);
    fireEvent.click(getByText("Test Submit"));
    expect(dummyModalProps.onSubmit).toHaveBeenCalled();
  });

  it("calls onCancel when Cancel button is clicked", () => {
    const { getByText } = render(<Modal {...dummyModalProps} />);
    fireEvent.click(getByText("Test Cancel"));
    expect(dummyModalProps.onCancel).toHaveBeenCalled();
  });
});
