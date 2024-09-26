import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createIdeaMutation } from "./mutations/createIdeaMutation";
import { Idea } from "../../types";

interface UseCreateIdeaResult {
  // Function to trigger the idea mutation, accepts ideaId, userId, content and createdAt as arguments.
  createIdea: (idea: CreateIdeaInput) => Promise<Idea>;
  // Indicates whether the idea is currently being submitted.
  isPending: boolean;
  // Indicates whether an error occurred during the idea submission.
  isError: boolean;
  // The error object if an error occurred, or null/undefined otherwise.
  error?: Error | null;
}

export interface CreateIdeaInput {
  name: string;
  description: string;
  benefit: string;
  ideatorClusterId: string;
  towards2050Ids: string[];
  successPillarIds: string[];
  impactIds: string[];
}

/**
 * Custom hook for submitting a idea on an idea.
 * Uses a React Query mutation to handle the state and process of idea submission.
 *
 * @returns {UseCreateIdeaResult} An object containing the mutation function (ideaOnIdea) and mutation state.
 */
export function useCreateIdea(): UseCreateIdeaResult {
  const queryClient = useQueryClient(); // Initialize query client

  const { mutateAsync, isPending, isError, error } = useMutation<
    Idea,
    Error,
    CreateIdeaInput
  >({
    mutationFn: createIdeaMutation,
    onSuccess: (variables) => {
      // Invalidate the query for the specific idea to refresh it with the new data
      queryClient.invalidateQueries({ queryKey: ["idea", variables.id] });
      queryClient.invalidateQueries({ queryKey: ["ideas"] });
    },
  });
  // Wrap mutate to accept three parameters and pass them as an object
  const createIdea = async (idea: CreateIdeaInput) => {
    return await mutateAsync(idea); // Package the arguments as a single object
  };

  return {
    createIdea, // Mutation trigger function
    isPending, // Indicates whether the idea is being submitted
    isError, // Indicates whether an error occurred during the mutation
    error, // Contains error details, if any
  };
}
