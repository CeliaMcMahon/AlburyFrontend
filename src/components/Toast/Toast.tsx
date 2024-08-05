import { toast, ToastOptions } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { ReactElement } from "react";

/**
 * Toast component
 * Provides methods to trigger toast notifications.
 * Displays a toast notification with customisable options.
 *
 * @param {Object} props - The component properties.
 * @param {string} props.message - The message to display in the toast.
 * @param {"info" | "success" | "warning" | "error"} props.type - The type of toast.
 * @param {ToastOptions} [props.options] - Optional additional options for the toast.
 * @returns {ReactElement} The toast notification component.
 */
const Toast = ({
    message,
    type,
    options,
  }: {
    message: string;
    type: "info" | "success" | "warning" | "error";
    options?: ToastOptions;
  }): ReactElement | null => {
    // Trigger the toast on mount or based on some action
    switch (type) {
      case "success":
        toast.success(message, options);
        break;
      case "error":
        toast.error(message, options);
        break;
      case "warning":
        toast.warn(message, options);
        break;
      case "info":
      default:
        toast.info(message, options);
        break;
    }
  
    return null;
  };
  
  export default Toast;