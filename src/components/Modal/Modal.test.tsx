import "@testing-library/jest-dom/vitest";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render } from "@testing-library/react";
import Modal from "./Modal";

const dummyModal: {
  header: string;
  body: string;
  submitButtonProperties: {
    text: string;
    onClick: () => void;
  };
  cancelButtonProperties: {
    colour: string;
    text: string;
    onClick: () => void;
  };
  showModal: boolean;
} = {
  header: "Test Header",
  body: "Test Body",
  submitButtonProperties: {
    text: "Test Submit",
    onClick: () => {},
  },
  cancelButtonProperties: {
    colour: "bg-AlburyCoral",
    text: "Test Cancel",
    onClick: () => {},
  },
  showModal: true,
};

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
    const onClick = vi.fn();
    //even though dummyModal is constant, changing the content is fine, because it's the reference that is constant, not the content itself.
    //full credit to daniel for this trick, since it's unfortunately the clearest way to write it.

    dummyModal.submitButtonProperties.onClick = onClick;

    const { getByText } = render(<Modal {...dummyModal} />);
    fireEvent.click(getByText("Test Submit"));

    expect(onClick).toHaveBeenCalled();
  });

  it("runs Cancel event", () => {
    const onClick = vi.fn();

    dummyModal.cancelButtonProperties.onClick = onClick;

    const { getByText } = render(<Modal {...dummyModal} />);
    fireEvent.click(getByText("Test Cancel"));

    expect(onClick).toHaveBeenCalled();
  });
});
