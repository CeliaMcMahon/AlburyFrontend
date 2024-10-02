import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteIdeaMutation } from "./mutations/deleteIdea";
import useUser from "../Auth/useUser";
import { useEffect, useState } from "react";

/**
 * Custom hook for deleting an idea.
 * @returns An object containing the mutation function and its state.
 */
export function useDeleteIdea() {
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
    boolean, // The mutation resolves to a boolean indicating success
    Error,   // The type of error that could occur
    { ideaId: string; token: string } // The input parameters
  >({
    mutationFn: deleteIdeaMutation,
    onSuccess: () => {
      // Invalidate the query for the ideas list to refresh with new data
      queryClient.invalidateQueries({ queryKey: ["ideas" ] });
    },
  });

  // Wrap deleteIdea to include token and call the mutation
  const deleteIdea = async (ideaId: string) => {
    if (token) {
      await mutateAsync({ ideaId, token }); // Package the ideaId and token as an object
    } else {
      throw new Error("Authorization token is not available.");
    }
  };

  return {
    deleteIdea,       // Function to trigger the deletion
    isPending,        // Indicates if deletion is in progress
    isError,          // Indicates if an error occurred
    error,            // Contains error details, if any
    data,             // Contains the result of the deletion (if successful)
  };
}
