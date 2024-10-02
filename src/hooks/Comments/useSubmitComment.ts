import { useMutation, useQueryClient } from "@tanstack/react-query";
import { submitComment } from "./mutations/submitComment";
import { Comment } from "../../types";
import useUser from "../Auth/useUser";
import { useEffect, useState } from "react";

interface UseSubmitCommentResult {
  // Function to trigger the comment mutation, accepts ideaId, userId and content as arguments.
  commentOnIdea: (ideaId: string, userId: string, content: string) => void;
  // Indicates whether the comment is currently being submitted.
  isPending: boolean;
  // Indicates whether an error occurred during the comment submission.
  isError: boolean;
  // The error object if an error occurred, or null/undefined otherwise.
  error?: Error | null;
  // The result of the comment submission if the mutation was successful, or undefined if not yet completed.
  data?: Comment | null;
}

/**
 * Custom hook for submitting a comment on an idea, with authorization.
 * Uses a React Query mutation to handle the state and process the comment submission.
 *
 * @returns {UseSubmitCommentResult} An object containing the mutation function (commentOnIdea) and mutation state.
 */
export function useSubmitComment(): UseSubmitCommentResult {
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
    Comment,
    Error,
    { ideaId: string; userId: string; content: string; token: string }
  >({
    mutationFn: submitComment,
    onSuccess: (variables) => {
      // Invalidate the query for the specific idea to refresh it with the new data
      queryClient.invalidateQueries({ queryKey: ["idea", variables.id] });
    },
  });

  // Wrap mutate to include the token and submit comment
  const commentOnIdea = (ideaId: string, userId: string, content: string) => {
    if (token) {
      mutateAsync({ ideaId, userId, content, token }); // Package the arguments as a single object
    }
  };

  return {
    commentOnIdea, // Mutation trigger function
    isPending, // Indicates whether the comment is being submitted
    isError, // Indicates whether an error occurred during the mutation
    error, // Contains error details, if any
    data, // Contains the result of the successful comment submission
  };
}
