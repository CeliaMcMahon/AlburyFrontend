import { toast, ToastOptions } from "react-toastify";

/**
 * Show a success toast notification
 *
 * @param {string} message - The message to display in the toast.
 * @param {ToastOptions} [options] - Optional additional options for the toast.
 */
export function showSuccessToast(message: string, options?: ToastOptions): void {
  toast.success(message, {
    ...options,
    className: "bg-green-100 text-green-900",
  });
}

/**
 * Show an error toast notification
 *
 * @param {string} message - The message to display in the toast.
 * @param {ToastOptions} [options] - Optional additional options for the toast.
 */
export function showErrorToast(message: string, options?: ToastOptions): void {
  toast.error(message, {
    ...options,
    className: "bg-red-100 text-red-900",
  });
}

/**
 * Show a warning toast notification with Tailwind CSS styling.
 *
 * @param {string} message - The message to display in the toast.
 * @param {ToastOptions} [options] - Optional additional options for the toast.
 */
export function showWarningToast(message: string, options?: ToastOptions): void {
  toast.warn(message, {
    ...options,
    className: "bg-yellow-100 text-yellow-900",
  });
}

/**
 * Show an info toast notification with Tailwind CSS styling.
 *
 * @param {string} message - The message to display in the toast.
 * @param {ToastOptions} [options] - Optional additional options for the toast.
 */
export function showInfoToast(message: string, options?: ToastOptions): void {
  toast.info(message, {
    ...options,
    className: "bg-blue-100 text-blue-900",
  });
}
