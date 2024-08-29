import "@testing-library/jest-dom/vitest";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render } from "@testing-library/react";
import Modal, { ButtonProps } from "./Modal";

const dummyModalProps = {
  header: "Test Header",
  body: "Test Body",
  buttons: [
    {
      buttonText: "Test Submit",
      buttonColor: "blue",
      size: "lg" as const,
      textSize: "lg" as const,
      onClick: vi.fn(),  // Required onClick
    },
    {
      buttonText: "Test Cancel",
      buttonColor: "red",
      size: "lg" as const,
      textSize: "lg" as const,
      onClick: vi.fn(),  // Required onClick
    },
  ] as ButtonProps[],
  showModal: true,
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

  it("renders Buttons", () => {
    const { getAllByRole } = render(<Modal {...dummyModalProps} />);
    const buttons = getAllByRole('button');
    expect(buttons.length).toBe(2); // Expecting both Submit and Cancel buttons
    expect(buttons[0].textContent).toBe("Test Submit");
    expect(buttons[1].textContent).toBe("Test Cancel");
  });

  it("calls the correct button's onClick when clicked", () => {
    const { getAllByRole } = render(<Modal {...dummyModalProps} />);
    const buttons = getAllByRole('button');
    
    fireEvent.click(buttons[0]); // Click the first button
    expect(dummyModalProps.buttons[0].onClick).toHaveBeenCalled();
    
    fireEvent.click(buttons[1]); // Click the second button
    expect(dummyModalProps.buttons[1].onClick).toHaveBeenCalled();
  });

  it("renders only one button when there's only one button in the array", () => {
    const singleButtonProps = {
      ...dummyModalProps,
      buttons: [
        {
          buttonText: "Single Button",
          buttonColor: "green",
          size: "lg" as const,
          textSize: "lg" as const,
          onClick: vi.fn(),  // Required onClick
        },
      ],
    };

    const { getAllByRole } = render(<Modal {...singleButtonProps} />);
    const buttons = getAllByRole('button');
    expect(buttons.length).toBe(1);
    expect(buttons[0].textContent).toBe("Single Button");
  });

  it("renders correctly when no buttons are provided", () => {
    const noButtonProps = {
      ...dummyModalProps,
      buttons: [],
    };

    const { queryByRole } = render(<Modal {...noButtonProps} />);
    const button = queryByRole('button');
    expect(button).toBeNull(); // No buttons should be rendered
  });
});
