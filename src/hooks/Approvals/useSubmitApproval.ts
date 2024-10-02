import { useMutation, useQueryClient } from "@tanstack/react-query";
import { submitApproval } from "./mutations/submitApproval";
import { Approval } from "../../types";
import useUser from "../Auth/useUser";

interface UseSubmitApprovalResult {
  // Function to trigger the approval mutation, accepts ideaId and userId as arguments.
  approvalOfIdea: (ideaId: string, userId: string) => void;
  // Indicates whether the approval is currently being submitted.
  isPending: boolean;
  // Indicates whether an error occurred during the approval submission.
  isError: boolean;
  // The error object if an error occurred, or null/undefined otherwise.
  error?: Error | null;
  // The result of the approval submission if the mutation was successful, or undefined if not yet completed.
  data?: Approval | null;
}

/**
 * Custom hook for submitting an approval on an idea, with authorization.
 * Uses a React Query mutation to handle the state and process of approval submission.
 * 
 * @returns {UseSubmitApprovalResult} An object containing the mutation function (approvalOfIdea) and mutation state.
 */
export function useSubmitApproval(): UseSubmitApprovalResult {
  const queryClient = useQueryClient(); // Initialize query client
  const { getToken } = useUser(); // Retrieve bearer token

  const { mutateAsync, isPending, isError, error, data } = useMutation<
    Approval,
    Error,
    { ideaId: string; userId: string; token: string }
  >({
    mutationFn: submitApproval,
    onSuccess: (variables) => {
      // Invalidate the query for the specific idea to refresh it with the new data
      queryClient.invalidateQueries({ queryKey: ["idea", variables.id] });
    },
  });

  // Wrap mutate to include the token and submit approval
  const approvalOfIdea = async (ideaId: string, userId: string) => {
    const bearerToken = await getToken();
    if (bearerToken) {
      mutateAsync({ ideaId, userId, token: bearerToken }); // Package the arguments as a single object
    }
  };

  return {
    approvalOfIdea,  // Mutation trigger function
    isPending,       // Indicates whether the approval is being submitted
    isError,         // Indicates whether an error occurred during the mutation
    error,           // Contains error details, if any
    data,            // Contains the result of the successful approval submission
  };
}