import { render, screen } from "@testing-library/react";
import Toast from "./Toast";
import { toast, ToastContainer, ToastOptions, ToastPosition } from "react-toastify";
import { describe, expect, it, afterEach, vi } from "vitest";
import '@testing-library/jest-dom';

// Mock react-toastify methods
vi.mock("react-toastify", () => ({
  toast: {
    success: vi.fn(),
    error: vi.fn(),
    warn: vi.fn(),
    info: vi.fn(),
  },
  ToastContainer: vi.fn(() => <div data-testid="toast-container" />),
}));

describe("Toast Component", () => {
  afterEach(() => {
    vi.clearAllMocks(); // Clear mocks after each test to prevent interference
  });

  it("renders without crashing", () => {
    const { asFragment } = render(<Toast message="Test message" type="info" />);
    expect(asFragment()).toMatchSnapshot(); // Create a snapshot of the component
    expect(toast.info).toHaveBeenCalled(); // Ensure it calls the info toast
  });

  it("displays the provided message", () => {
    const message = "Test message";
    render(<Toast message={message} type="info" />);
    expect(toast.info).toHaveBeenCalledWith(message, undefined);
  });

  it("applies the correct toast type for success", () => {
    render(<Toast message="Success message" type="success" />);
    expect(toast.success).toHaveBeenCalledWith("Success message", undefined);
  });

  it("applies the correct toast type for error", () => {
    render(<Toast message="Error message" type="error" />);
    expect(toast.error).toHaveBeenCalledWith("Error message", undefined);
  });

  it("applies the correct toast type for warning", () => {
    render(<Toast message="Warning message" type="warning" />);
    expect(toast.warn).toHaveBeenCalledWith("Warning message", undefined);
  });

  it("applies additional options to the toast", () => {
    const options: ToastOptions = { autoClose: 3000, position: "top-right" as ToastPosition };
    render(<Toast message="Test message" type="info" options={options} />);
    expect(toast.info).toHaveBeenCalledWith("Test message", options);
  });

  it("renders the ToastContainer", () => {
    const { asFragment } = render(<ToastContainer />);
    expect(asFragment()).toMatchSnapshot(); // Create a snapshot for the ToastContainer
    const toastContainer = screen.getByTestId("toast-container");
    expect(toastContainer).toBeInTheDocument();
  });
});
