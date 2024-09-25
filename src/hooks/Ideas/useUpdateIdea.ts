import { useMutation } from "@tanstack/react-query";
import { updateIdeaMutation } from "./mutations/updateIdea";
import { Idea } from "../../types";

/**
 * Custom hook for updating an idea.
 * @returns An object containing the mutation function and its state.
 */
export function useUpdateIdea() {
  const {
    mutateAsync: updateIdea,  // The function to call when you want to update the idea
    isPending,                // True when the mutation is in progress
    isError,                  // True if there was an error
    error,                    // Error object if an error occurred
    isSuccess,                // True if the mutation was successful
  } = useMutation<Idea, Error, { id: string; updatedIdea: Partial<Idea> }>({
    mutationFn: ({ id, updatedIdea }) => updateIdeaMutation(id, updatedIdea),
  });

  return {
    updateIdea,
    isPending,
    isError,
    error,
    isSuccess,
  };
}
