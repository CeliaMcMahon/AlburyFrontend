import { ReactElement } from "react";
import ReactModal from "react-modal";
import Title from "../Typography/Title";
import Text from "../Typography/Text";
import Button from "../Button/Button";

interface ModalProps {
  header: string;
  body: string;
  submitButtonText: string;
  cancelButtonText: string;
  onSubmit: () => void;
  onCancel: () => void;
  showModal: boolean;
  submitButtonSize?: "sm" | "lg";
  cancelButtonSize?: "sm" | "lg";
  submitButtonTextSize?: "sm" | "lg";
  cancelButtonTextSize?: "sm" | "lg";
}

/**
 * Modal Component
 * Renders a modal prompt with a header, body, and two customizable buttons.
 *
 * @param {string} header - The header text of the modal prompt.
 * @param {string} body - The body text of the modal prompt.
 * @param {string} submitButtonText - The text displayed on the submit button.
 * @param {string} cancelButtonText - The text displayed on the cancel button.
 * @param {function} onSubmit - The function to call when the submit button is clicked.
 * @param {function} onCancel - The function to call when the cancel button is clicked.
 * @param {boolean} showModal - Whether the modal is currently shown.
 * @param {"sm" | "lg"} [submitButtonSize="lg"] - The size of the submit button. Optional, defaults to "lg".
 * @param {"sm" | "lg"} [cancelButtonSize="lg"] - The size of the cancel button. Optional, defaults to "lg".
 * @param {"sm" | "lg"} [submitButtonTextSize="lg"] - The size of the submit button text. Optional, defaults to "lg".
 * @param {"sm" | "lg"} [cancelButtonTextSize="lg"] - The size of the cancel button text. Optional, defaults to "lg".
 * @returns {ReactElement} The rendered modal component.
 */

const Modal = ({
  header,
  body,
  submitButtonText,
  cancelButtonText,
  onSubmit,
  onCancel,
  showModal,
  submitButtonSize = "lg",
  cancelButtonSize = "lg",
  submitButtonTextSize = "lg",
  cancelButtonTextSize = "lg",
}: ModalProps): ReactElement => {
  return (
    <ReactModal
      appElement={document.getElementById("root") as HTMLElement}
      ariaHideApp={process.env.NODE_ENV !== "test"}
      overlayClassName={
        "fixed inset-0 bg-black bg-opacity-25 flex items-center justify-center"
      }
      className={
        "relative rounded-md bg-white p-6 w-full max-w-lg mx-auto shadow-lg"
      }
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
          <Button
            onClick={onCancel}
            buttonColour="bg-AlburyCoral"
            size={cancelButtonSize}
            fontSize={cancelButtonTextSize}
          >
            {cancelButtonText}
          </Button>
          <Button
            onClick={onSubmit}
            buttonColour="bg-AlburyAqua"
            size={submitButtonSize}
            fontSize={submitButtonTextSize}
          >
            {submitButtonText}
          </Button>
        </div>
      </div>
    </ReactModal>
  );
};

export default Modal;
