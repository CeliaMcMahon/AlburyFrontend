import { ReactElement, ReactNode } from "react";
import { Ban } from "lucide-react";
import React from "react";

/**
 * IconButton component
 * Renders an icon button with different icons and sizes.
 *
 * @param {Object} props - The component properties.
 * @param {string} [props.size] - The size of the icon button. Possible values: "sm", "md" and "lg". Default is "md".
 * @param {boolean} [props.isVisible] - Whether the button is visible. Default is true. If set to false, the button isn't rendered.
 * @param {boolean} [props.isDisabled] - Whether or not the button is disabled. Default is false.
 * @param {ReactElement} [props.icon] - The icon used for the button. Default is set to Ban.
 * @param {string} [tooltip] - The tooltip that appears next to the icon when hovering.
 * @param {ReactNode} [props.children] - The text to display next to the button.
 * @param {string} [props.textSize] - The size of the text. Possible values: "sm, "md" and "lg". Default is "md".
 * @param {string} [props.className] - Extra className applied to the button.
 * @param {function} props.onClick - The function to call when the button is clicked.
 * @returns {ReactElement} - The rendered icon button.
 */
const IconButton = ({
  size = "md",
  isVisible = true,
  isDisabled = false,
  icon = <Ban />,
  tooltip,
  children,
  textSize = "md",
  className,
  onClick,
}: {
  size?: "sm" | "md" | "lg";
  isVisible?: boolean;
  isDisabled?: boolean;
  icon?: ReactElement;
  tooltip?: string;
  children?: ReactNode;
  textSize?: "sm" | "md" | "lg";
  className?: string;
  onClick: () => void;
}): ReactElement | null => {
  //Define different sizes for the icon buttons
  const sizeClasses = {
    sm: "w-fit h-5",
    md: "w-fit h-7",
    lg: "w-fit h-9",
  };
  //Define different sizes for the text
  const textSizeClasses = {
    sm: "text-xs",
    md: "text-sm",
    lg: "text-lg",
  };

  const disabledButtonClasses = isDisabled
    ? "opacity-50"
    : "hover:text-blue-500";
  const disabledTextClasses = isDisabled
    ? "text-gray-500"
    : "text-AlburyNavy hover:text-blue-500";

  const buttonClasses = `flex items-center justify-center ${disabledButtonClasses} ${className}`;
  const textClasses = `${textSizeClasses[textSize]} ml-2 ${disabledTextClasses}`;

  if (!isVisible) {
    return null;
  }

  return (
    <button
      title={tooltip}
      disabled={isDisabled}
      className={buttonClasses}
      onClick={onClick}
    >
      {icon &&
        React.cloneElement(icon as ReactElement, {
          className: `${(icon as ReactElement).props.className || ""} ${
            sizeClasses[size]
          }`,
        })}
      {children && <span className={textClasses}>{children}</span>}
    </button>
  );
};

export default IconButton;
