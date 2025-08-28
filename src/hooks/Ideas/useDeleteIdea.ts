import { useMutation } from "@tanstack/react-query";
import { deleteIdeaMutation } from "./mutations/deleteIdea";
import useUser from "../Auth/useUser";

/**
 * Custom hook for deleting an idea.
 * @returns An object containing the mutation function and its state.
 */
export function useDeleteIdea() {
  const { bearerToken: token } = useUser(); // Retrieve bearerToken

  const {
    mutateAsync,
    isPending,        // Boolean indicating if the deletion is in progress
    isError,          // Boolean indicating if there was an error
    error,            // Error object if an error occurred
    isSuccess,        // Boolean indicating if the deletion was successful
  } = useMutation<boolean, Error, { ideaId: string; token: string }>({
    mutationFn: deleteIdeaMutation,
  });

  const deleteIdea = async (ideaId: string) => {
    if (!token) {
      throw new Error("Authorization token is not available.");
    }
    await mutateAsync({ ideaId, token });
  };

  return {
    deleteIdea, // Function to call to delete the idea
    isPending,  // Indicates whether the deletion is in progress
    isError,    // Indicates whether an error occurred
    error,      // Error object
    isSuccess,  // Indicates success
  };
}
