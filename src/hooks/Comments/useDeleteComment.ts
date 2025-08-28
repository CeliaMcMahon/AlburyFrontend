import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteComment as deleteCommentMutation } from "./mutations/deleteComment";
import useUser from "../Auth/useUser";

interface UseDeleteCommentResult {
  // Function to trigger the comment mutation, accepts ideaId, userId and content as arguments.
  deleteComment: (ideaId: string, commentId: string) => Promise<void>;
  // Indicates whether the comment is currently being deleted.
  isPending: boolean;
  // Indicates whether an error occurred during the comment deletion.
  isError: boolean;
  // The error object if an error occurred, or null/undefined otherwise.
  error?: Error | null;
  // The result of the comment deletion if the mutation was successful, or undefined if not yet completed.
  data?: Comment | null;
}

/**
 * Custom hook for deleting a comment on an idea.
 * Uses a React Query mutation to handle the state and process the deletion.
 *
 * @returns {UseDeleteCommentResult} An object containing the mutation function (deleteComment) and mutation state.
 */
export function useDeleteComment(): UseDeleteCommentResult {
  const queryClient = useQueryClient(); // Initialize query client
  const { bearerToken: token } = useUser(); // Retrieve bearerToken

  const { mutateAsync, isPending, isError, error } = useMutation<
    boolean,
    Error,
    { commentId: string; ideaId: string; token: string }
  >({
    mutationFn: deleteCommentMutation,
    onSuccess: (_, variables) => {
      // Invalidate the idea query to refresh comments
      queryClient.invalidateQueries({ queryKey: ["idea", variables.ideaId] });
    },
  });

  const deleteComment = async (ideaId: string, commentId: string): Promise<void> => {
    if (!token) {
      throw new Error("Authorization token is not available.");
    }
    await mutateAsync({ ideaId, commentId, token });
  };

  return {
    deleteComment,
    isPending,
    isError,
    error,
  };
}
