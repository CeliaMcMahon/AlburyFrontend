import { useMutation } from "@tanstack/react-query";
import { deleteIdeaMutation } from "./mutations/deleteIdea";
import { useGraphToken } from "../Auth/useGraphToken"; // Import token hook

/**
 * Custom hook for deleting an idea.
 * @returns An object containing the mutation function and its state.
 */
export function useDeleteIdea() {
  const { token, isLoading: tokenLoading } = useGraphToken();

  const {
    mutateAsync: deleteIdea,
    isPending,        // Boolean indicating if the deletion is in progress
    isError,          // Boolean indicating if there was an error
    error,            // Error object if an error occurred
    isSuccess,        // Boolean indicating if the deletion was successful
  } = useMutation<boolean, Error, { ideaId: string; token: string }>({
    mutationFn: ({ ideaId, token }) => deleteIdeaMutation(ideaId, token),
  });

  // Wrap deleteIdea to include token when calling the mutation
  const wrappedDeleteIdea = async (ideaId: string) => {
    if (token && !tokenLoading) {
      return await deleteIdea({ ideaId, token });
    } else {
      throw new Error("Authorization token is not available.");
    }
  };

  return {
    deleteIdea: wrappedDeleteIdea, // Function to call to delete the idea
    isPending,        // Boolean indicating if the deletion is in progress
    isError,          // Boolean indicating if there was an error
    error,            // Error object if an error occurred
    isSuccess,        // Boolean indicating if the deletion was successful
  };
}
