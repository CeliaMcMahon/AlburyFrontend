import { useMutation, useQueryClient } from "@tanstack/react-query";
import { submitVote } from "./mutations/submitVote";
import { Vote } from "../../types";
import useUser from "../Auth/useUser";
import { useEffect, useState } from "react";

interface UseSubmitVoteResult {
  // Function to trigger the vote mutation, accepts ideaId, userId, and voteStatus as arguments.
  voteOnIdea: (
    ideaId: string,
    userId: string,
    voteStatus: number
  ) => Promise<void>;
  // Indicates whether the vote is currently being submitted.
  isPending: boolean;
  // Indicates whether an error occurred during the vote submission.
  isError: boolean;
  // The error object if an error occurred, or null/undefined otherwise.
  error?: Error | null;
  // The result of the vote submission if the mutation was successful, or undefined if not yet completed.
  data?: Vote | null;
}

/**
 * Custom hook for submitting a vote on an idea.
 * Uses a React Query mutation to handle the state and process of vote submission.
 *
 * @returns {UseSubmitVoteResult} An object containing the mutation function (voteOnIdea) and mutation state.
 */
export function useSubmitVote(): UseSubmitVoteResult {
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

  const { mutateAsync, isPending, isError, error, data } = useMutation<
    Vote,
    Error,
    { ideaId: string; userId: string; voteStatus: number; token: string }
  >({
    mutationFn: submitVote,
    onSuccess: (_, variables) => {
      // Invalidate the query for the specific idea to refresh it with the new data
      queryClient.invalidateQueries({ queryKey: ["idea", variables.ideaId] });
    },
  });
  // Wrap mutate to include the token and submit vote
  const voteOnIdea = async (
    ideaId: string,
    userId: string,
    voteStatus: number
  ) => {
    if (token) {
      mutateAsync({ ideaId, userId, voteStatus, token }); // Package the arguments as a single object
    }
  };

  return {
    voteOnIdea, // Mutation trigger function
    isPending, // Indicates whether the vote is being submitted
    isError, // Indicates whether an error occurred during the mutation
    error, // Contains error details, if any
    data, // Contains the result of the successful vote submission
  };
}
