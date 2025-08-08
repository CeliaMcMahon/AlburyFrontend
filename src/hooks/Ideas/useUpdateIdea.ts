import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateIdeaMutation } from "./mutations/updateIdea";
import { Idea } from "../../types";
import useUser from "../Auth/useUser";

/**
 * Custom hook for updating an idea.
 * @returns An object containing the mutation function and its state.
 */
export function useUpdateIdea() {
  const queryClient = useQueryClient();
  const { bearerToken: token } = useUser(); // Retrieve bearerToken

  const {
    mutateAsync: updateIdea, // The function to call when you want to update the idea
    isPending, // True when the mutation is in progress
    isError, // True if there was an error
    error, // Error object if an error occurred
    isSuccess, // True if the mutation was successful
  } = useMutation<Idea, Error, { ideaId: string; updatedIdea: Partial<Idea>; token: string }>({
    mutationFn: ({ ideaId, updatedIdea, token }) => updateIdeaMutation({ideaId, updatedIdea, token}),
    onSuccess: (data) => {
      // Invalidate the query for the specific idea to refresh it with the new data
      queryClient.invalidateQueries({ queryKey: ["idea", data.id] });
      queryClient.invalidateQueries({ queryKey: ["ideas"] });
    },
  });

  // Wrap updateIdea to include the token when calling the mutation
  const wrappedUpdateIdea = async (ideaId: string, updatedIdea: Partial<Idea>) => {
    if (token) {
      return await updateIdea({ ideaId, updatedIdea, token }); // Pass the token
    } else {
      throw new Error("Authorization token is not available.");
    }
  };

  return {
    updateIdea: wrappedUpdateIdea,
    isPending,
    isError,
    error,
    isSuccess,
  };
}
