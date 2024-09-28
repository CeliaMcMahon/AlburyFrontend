import { ReactElement, ReactNode } from "react";

/**
 * Button component
 * Renders a button with different sizes and colours.
 *
 * @param {Object} props - The component properties.
 * @param {string} [props.size] - The size of the button. Possible values: "sm", "lg". Default is "lg".
 * @param {string} [props.fontSize] - The size of the button font. Possible values: "sm", "lg". Default is "lg".
 * @param {string} [props.buttonColour] - The background colour of the button. Default is "bg-AlburyAqua".
 * @param {boolean} [props.isVisible] - Whether the button is visible. Default is true. If set to false, the button isn't rendered.
 * @param {boolean} [props.isDisabled] - Whether the button is disabled. Default is false.
 * @param {ReactNode} props.children - The content of the button.
 * @param {string} [props.className] - Extra className applied to the button.
 * @param {function} props.onClick - The function to call when the button is clicked.
 * @returns {ReactElement} The rendered button.
 */
const Button = ({
  size = "lg",
  fontSize = "lg",
  buttonColour = "bg-AlburyAqua",
  isVisible = true,
  isDisabled = false,
  children,
  className,
  onClick,
}: {
  size?: "sm" | "lg";
  fontSize?: "sm" | "lg";
  buttonColour?: string;
  isVisible?: boolean;
  isDisabled?: boolean;
  children: ReactNode;
  className?: string;
  onClick: () => void;
}): ReactElement | null => {
  // Define different sizes for the buttons
  const sizeClasses = {
    sm: "w-36 h-12",
    lg: "w-48 h-16",
  };
  //Define different sizes for the button fonts
  const fontSizeClasses = {
    sm: "text-base",
    lg: "text-2xl",
  };

  if (!isVisible) {
    return null;
  }

  return (
    <button
      className={`${buttonColour} ${sizeClasses[size]} ${fontSizeClasses[fontSize]} text-AlburyNavy rounded shadow-buttonShadow font-bold ${className} ${
        isDisabled ? "opacity-50 cursor-not-allowed" : ""
      }`} // Add conditional opacity and cursor style
      onClick={isDisabled ? undefined : onClick} // Prevent onClick if disabled
      disabled={isDisabled} // Set disabled attribute
    >
      {children}
    </button>
  );
};

export default Button;
