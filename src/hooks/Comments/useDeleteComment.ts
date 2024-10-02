import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteComment as deleteCommentMutation } from "./mutations/deleteComment";
import { Comment } from "../../types";
import useUser from "../Auth/useUser";
import { useEffect, useState } from "react";

interface UseDeleteCommentResult {
  // Function to trigger the comment mutation, accepts ideaId, userId and content as arguments.
  deleteComment: (ideaId: string, commentId: string) => Promise<void>;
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
 * @returns {UseDeleteCommentResult} An object containing the mutation function (commentOnIdea) and mutation state.
 */
export function useDeleteComment(): UseDeleteCommentResult {
  const queryClient = useQueryClient(); // Initialize query client
  const [token, setToken] = useState<string | undefined>(undefined);
  const { getToken } = useUser();

  useEffect(() => {
    const fetchToken = async () => {
      const newToken = await getToken();
      setToken(newToken);
    };
    fetchToken();
  }, [getToken, token]);

  const { mutateAsync, isPending, isError, error } = useMutation<
    void,
    Error,
    { ideaId: string; commentId: string; token: string }
  >({
    mutationFn: deleteCommentMutation,
    onSuccess: (_, input) => {
      // Invalidate the query for the specific idea to refresh it with the new data
      queryClient.invalidateQueries({ queryKey: ["idea", input.ideaId] });
    },
  });

  // Wrap mutate to include the token and submit comment
  const deleteComment = async (ideaId: string, commentId: string) => {
    if (token) {
      mutateAsync({ ideaId, commentId, token }); // Package the arguments as a single object
    }
  };

  return {
    deleteComment, // Mutation trigger function
    isPending, // Indicates whether the comment is being submitted
    isError, // Indicates whether an error occurred during the mutation
    error, // Contains error details, if any
  };
}
