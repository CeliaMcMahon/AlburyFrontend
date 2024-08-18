import { ReactElement } from "react";
import ReactModal from "react-modal";

import Title from "../Typography/Title";
import Text from "../Typography/Text";
import Button from "../Button/Button";

/**
 * Suggestions:
 *  for props:
 * make header and body ReachElement Type
 * Take in Submit function
 * take in Reset Fucntion,
 * take in opn state
 * take in open state
 *
 */

interface ModalButtonProperties {
  size?: "sm" | "lg";
  fontSize?: "sm" | "lg";
  colour?: string;
  isDisabled?: boolean;
  text: string;
  onClick: () => void;
}

/**
 * Modal Component
 * Renders a modal prompt with a header, body, and the properties of two Button components.
 *
 * @param {string} header - The header text of the modal prompt.
 * @param {string} body - The body text of the modal prompt.
 * @param {ModalButtonProperties} submitButtonProperties - Button properties passed to the Submit button.
 * @param {ModalButtonProperties} cancelButtonProperties - Button properties passed to the Cancel button.
 * @param {boolean} showModal - Whether the modal is being shown or not.
 */

const Modal = ({
  header,
  body,
  submitButtonProperties,
  cancelButtonProperties,
  showModal,
}: {
  header: string;
  body: string;
  submitButtonProperties: ModalButtonProperties;
  cancelButtonProperties: ModalButtonProperties;
  showModal: boolean;
}): ReactElement => {
  return (
    <ReactModal
      appElement={document.getElementById("root") as HTMLElement}
      ariaHideApp={process.env.NODE_ENV !== "test"}
      overlayClassName={
        "flex h-lvh w-full items-center justify-center bg-black/25 min-h-full"
      }
      className={
        "relative rounded-md mx-0 my-auto bg-white flex-shrink-0 min-w-[800px] min-h-[250px] p-6"
      }
      isOpen={showModal}
    >
      <div className="flex flex-col h-full justify-between">
        <h1 className="flex-2 flex items-start">
          <Title>{header}</Title>
        </h1>

        <div className="flex-1 flex items-center whitespace-pre-line">
          <Text>{body}</Text>
        </div>

        <div className="flex-2 flex justify-end space-x-10">
          <Button {...cancelButtonProperties}>
            {cancelButtonProperties.text}
          </Button>
          <Button {...submitButtonProperties}>
            {submitButtonProperties.text}
          </Button>
        </div>
      </div>
    </ReactModal>
  );
};

export default Modal;
