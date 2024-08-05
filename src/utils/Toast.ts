import { toast, ToastOptions } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

/**
 * Show a toast notification with customisable options.
 *
 * @param {string} message - The message to display in the toast.
 * @param {"info" | "success" | "warning" | "error"} type - The type of toast.
 * @param {ToastOptions} [options] - Optional additional options for the toast.
 */
function showToast(
  message: string,
  type: "info" | "success" | "warning" | "error",
  options?: ToastOptions
): void {
  // Trigger the toast based on the specified type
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
}

export default showToast;