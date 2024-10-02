import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createIdeaMutation } from "./mutations/createIdeaMutation";
import { Idea } from "../../types";
import useUser from "../Auth/useUser";
import { showSuccessToast } from "../../utils/Toast";
import { useEffect, useState } from "react";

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
  userId: string;
}

/**
 * Custom hook for submitting an idea with authorization.
 * Uses a React Query mutation to handle the state and process of idea submission.
 *
 * @returns {UseCreateIdeaResult} An object containing the mutation function (ideaOnIdea) and mutation state.
 */
export function useCreateIdea(): UseCreateIdeaResult {
  const queryClient = useQueryClient(); // Initialize query client
  const { getToken } = useUser(); // Retrieve bearerToken
  const [token, setToken] = useState<string | undefined>(undefined);

  useEffect(() => {
    const fetchToken = async () => {
      const newToken = await getToken();
      setToken(newToken);
    };
    fetchToken();
  }, [getToken, token]);

  const { mutateAsync, isPending, isError, error } = useMutation<
    Idea,
    Error,
    { idea: CreateIdeaInput; token: string }
  >({
    mutationFn: ({ idea, token }) => createIdeaMutation(idea, token), // Pass both idea and token to mutation function
    onSuccess: (variables) => {
      showSuccessToast(
        "Thank you! Your idea has been submitted. It will appear in the list if it is approved after review by the Innovations Team."
      );
      // Invalidate the query for the specific idea to refresh it with the new data
      queryClient.invalidateQueries({ queryKey: ["idea", variables.id] });
      queryClient.invalidateQueries({ queryKey: ["ideas"] });
    },
  });

  // Wrap mutateAsync to include the token in the request
  const createIdea = async (idea: CreateIdeaInput) => {
    if (token) {
      return await mutateAsync({ idea, token }); // Pass idea and token
    } else {
      throw new Error("Authorization token is not available.");
    }
  };

  return {
    createIdea, // Mutation trigger function
    isPending, // Indicates whether the idea is being submitted
    isError, // Indicates whether an error occurred during the mutation
    error, // Contains error details, if any
  };
}
