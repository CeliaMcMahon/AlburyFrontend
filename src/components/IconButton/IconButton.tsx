import { ReactElement } from "react";
import { Ban, LucideIcon } from 'lucide-react';

/**
 * Button component
 * Renders an icon button with different icons and sizes.
 *
 * @param {Object} props - The component properties.
 * @param {string} [props.size] - The size of the icon button. Possible values: "sm", "md" and "lg". Default is "md".
 * @param {string} [props.isVisible] - Whether the button is visible. Default is true. If set to false, the button isn't rendered. 
 * @param {LucideIcon} [props.buttonIcon] - The icon used for the button. Default is set to CircleHelp.
 * @param {string} [props.className] - Extra className applied to the button.
 * @param {string} [props.buttonText] - The text to display next to the icon.
 * @param {string} [props.textSize] - The size of the text. Possible values: "sm, "md" and "lg". Default is "md".
 * @param {function} props.onClick - The function to call when the button is clicked.
 * @returns {ReactElement} - The rendered icon button.
 */
const IconButton = ({
  size = "md",
  isVisible = true,
  buttonIcon : Icon = Ban,
  buttonText,
  textSize = "md",
  className,
  onClick,
} : {
  size? : "sm" | "md" | "lg";
  isVisible? : boolean;
  buttonIcon? : LucideIcon;
  buttonText? : string;
  textSize? : "sm" | "md" | "lg";
  className? : string;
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

  if(!isVisible){
    return null;
  }

  return (
    <button
      className={`${sizeClasses[size]} flex items-center justify-center ${className??""}`}
      onClick={onClick}
    >
      {Icon && <Icon className={sizeClasses[size]}/>}
      {buttonText && (
        <span className={`ml-2 text-AlburyNavy ${textSizeClasses[textSize]}`}>
          {buttonText}
        </span>
      )}
    </button>
  )
}

export default IconButton;