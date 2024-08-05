import { toast, ToastOptions, Id } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

/**
 * Show a toast notification with customisable options.
 *
 * @param {string} message - The message to display in the toast.
 * @param {"info" | "success" | "warning" | "error"} type - The type of toast.
 * @param {ToastOptions} [options] - Optional additional options for the toast.
 * @returns {Id} The ID of the displayed toast notification.
 */
function showToast(
  message: string,
  type: "info" | "success" | "warning" | "error",
  options?: ToastOptions
): Id {
  // Trigger the toast based on the specified type
  switch (type) {
    case "success":
      return toast.success(message, options);
    case "error":
      return toast.error(message, options);
    case "warning":
      return toast.warn(message, options);
    case "info":
    default:
      return toast.info(message, options);
  }
}

export default showToast;
