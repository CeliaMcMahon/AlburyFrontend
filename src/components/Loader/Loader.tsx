import { Loader2 } from "lucide-react";
import { ReactElement, ReactNode } from "react";

/**
 * LoaderCircle component
 * Renders a spinner with different sizes.
 *
 * @param {Object} props - The component properties.
 * @param {string} props.size - The size of the loader. Possible values: "sm", "md", "lg", "xl", "2xl".
 * @param {ReactNode} [props.spinner] - Optional custom spinner to render.
 * @returns {ReactElement} The rendered spinner.
 */
const LoaderCircle = ({
  size,
  spinner,
}: {
  size: "sm" | "md" | "lg" | "xl" | "2xl";
  spinner?: ReactNode;
}): ReactElement => {
  // Define different sizes for the spinner
  const sizeClasses = {
    sm: "w-4 h-4",
    md: "w-6 h-6",
    lg: "w-8 h-8",
    xl: "w-10 h-10",
    "2xl": "w-12 h-12",
  };

  return (
    <div
      // Apply the appropriate size class based on the size prop
      className={`${sizeClasses[size]} animate-spin stroke-AlburyNavy fill-AlburyNavy`}
      role="status"
    >
      {/* Render the custom spinner if provided, otherwise render the default spinner */}
      {spinner || <Loader2 size={"100%"} className="text-AlburyNavy" />}
    </div>
  );
};

/**
 * Simple wrapper component that swaps out children with a spinner
 * @param {Object} props - The component properties.
 * @param {boolean} props.isLoading - Is the component showing the loading state.
 * @param {string} props.size - The size of the loader.
 * @param {ReactElement} props.children - The children to render when not loading.
 * @param {ReactNode} [props.alternateSpinner] - Optional custom spinner to render.
 * @param {ReactElement} [props.children] - The children to render when loading.
 * @returns {ReactElement}
 */
const Loader = ({
  isLoading,
  size,
  children,
  alternateSpinner,
}: {
  isLoading: boolean;
  size: "sm" | "md" | "lg" | "xl" | "2xl";
  children: ReactElement;
  alternateSpinner?: ReactNode;
}): ReactElement => {
  return isLoading ? (
    <LoaderCircle size={size} spinner={alternateSpinner} />
  ) : (
    children
  );
};

export default Loader;
