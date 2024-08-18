import "@testing-library/jest-dom/vitest";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render } from "@testing-library/react";
import Modal from "./Modal";

const dummyModal = {
  header: "Test Header",
  body: "Test Body",
  submitButtonText: "Test Submit",
  cancelButtonText: "Test Cancel",
  onSubmit: vi.fn(),
  onCancel: vi.fn(),
  showModal: true,
  submitButtonSize: "lg",
  cancelButtonSize: "sm",
  submitButtonTextSize: "lg",
  cancelButtonTextSize: "sm",
} as const;

describe("ModalComponent", () => {
  it("renders", () => {
    render(<Modal {...dummyModal} />);
  });

  it("renders Header", () => {
    const { getByText } = render(<Modal {...dummyModal} />);
    expect(getByText("Test Header")).toBeInTheDocument();
  });

  it("renders Body", () => {
    const { getByText } = render(<Modal {...dummyModal} />);
    expect(getByText("Test Body")).toBeInTheDocument();
  });

  it("renders Submit Button", () => {
    const { getByText } = render(<Modal {...dummyModal} />);
    expect(getByText("Test Submit")).toBeInTheDocument();
  });

  it("renders Cancel Button", () => {
    const { getByText } = render(<Modal {...dummyModal} />);
    expect(getByText("Test Cancel")).toBeInTheDocument();
  });

  it("matches snapshot", () => {
    const { container } = render(<Modal {...dummyModal} />);
    expect(container).toMatchSnapshot();
  });

  it("runs Submit event", () => {
    const { getByText } = render(<Modal {...dummyModal} />);
    fireEvent.click(getByText("Test Submit"));

    expect(dummyModal.onSubmit).toHaveBeenCalled();
  });

  it("runs Cancel event", () => {
    const { getByText } = render(<Modal {...dummyModal} />);
    fireEvent.click(getByText("Test Cancel"));

    expect(dummyModal.onCancel).toHaveBeenCalled();
  });

  it("applies the correct submit button size", () => {
    const { getByText } = render(<Modal {...dummyModal} />);
    const submitButton = getByText("Test Submit");
    expect(submitButton).toHaveClass("w-48 h-16");  // These classes correspond to 'lg' size
  });

  it("applies the correct cancel button size", () => {
    const { getByText } = render(<Modal {...dummyModal} />);
    const cancelButton = getByText("Test Cancel");
    expect(cancelButton).toHaveClass("w-36 h-12");  // These classes correspond to 'sm' size
  });

  it("applies the correct submit button text size", () => {
    const { getByText } = render(<Modal {...dummyModal} />);
    const submitButton = getByText("Test Submit");
    expect(submitButton).toHaveClass("text-2xl");  // This class corresponds to 'lg' text size
  });

  it("applies the correct cancel button text size", () => {
    const { getByText } = render(<Modal {...dummyModal} />);
    const cancelButton = getByText("Test Cancel");
    expect(cancelButton).toHaveClass("text-base");  // This class corresponds to 'sm' text size
  });
});
