import { ReactElement } from "react";
import ReactModal from "react-modal";
import Title from "../Typography/Title";
import Text from "../Typography/Text";
import Button from "../Button/Button";

export interface ButtonProps {
  buttonText: string;
  buttonColor: string;
  size: "sm" | "lg";
  textSize: "sm" | "lg";
  onClick: () => void;
}

interface ModalProps {
  header: string;
  body: string;
  buttons: ButtonProps[];
  showModal: boolean;
}

/**
 * Modal Component
 * Renders a modal prompt with a header, body, and customizable buttons.
 *
 * @param {string} header - The header text of the modal prompt.
 * @param {string} body - The body text of the modal prompt.
 * @param {ButtonProps[]} buttons - An array of objects defining the buttons within the modal. Each button should have its own `onClick` handler.
 * @param {boolean} showModal - Whether the modal is currently shown.
 * @returns {ReactElement} The rendered modal component.
 */

const Modal = ({
  header,
  body,
  buttons,
  showModal,
}: ModalProps): ReactElement => {
  return (
    <ReactModal
      appElement={document.getElementById("root") as HTMLElement}
      ariaHideApp={process.env.NODE_ENV !== "test"}
      overlayClassName={"fixed inset-0 bg-black bg-opacity-25 flex items-center justify-center"}
      className={"relative rounded-md bg-white p-6 w-full max-w-lg mx-auto shadow-lg"}
      isOpen={showModal}
    >
      <div className="flex flex-col h-full justify-between">
        <h1 className="flex-2 flex items-start mb-4">
          <Title>{header}</Title>
        </h1>

        <div className="flex-1 flex items-center whitespace-pre-line mb-6">
          <Text>{body}</Text>
        </div>

        <div className="flex-2 flex justify-end space-x-4">
          {buttons.map((button, index) => (
            <Button
              key={index}
              onClick={button.onClick} // Each button handles its own click
              buttonColour={button.buttonColor}
              size={button.size}
              fontSize={button.textSize}
            >
              {button.buttonText}
            </Button>
          ))}
        </div>
      </div>
    </ReactModal>
  );
};

export default Modal;
