import { useMutation } from "@tanstack/react-query";
import { deleteIdeaMutation } from "./mutations/deleteIdea";

/**
 * Custom hook for deleting an idea.
 * @returns An object containing the mutation function and its state.
 */
export function useDeleteIdea() {
  const {
    mutateAsync: deleteIdea,
    isPending,
    isError,
    error,
    isSuccess,
  } = useMutation<boolean, Error, string>({
    mutationFn: deleteIdeaMutation,
  });

  return {
    deleteIdea,       // Function to call to delete the idea
    isPending,        // Boolean indicating if the deletion is in progress
    isError,          // Boolean indicating if there was an error
    error,            // Error object if an error occurred
    isSuccess,        // Boolean indicating if the deletion was successful
  };
}
