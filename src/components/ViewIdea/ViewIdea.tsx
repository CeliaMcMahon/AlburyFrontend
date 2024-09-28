import { useCallback, useEffect, useState } from "react";
import { EditIdeaContent } from "./EditIdeaContent/EditIdeaContent";
import { ViewIdeaContent } from "./ViewIdeaContent/ViewIdeaContent";
import IconButton from "../IconButton/IconButton";
import { PencilLineIcon, Save, Trash2, X as XIcon } from "lucide-react";
import Modal, { ButtonProps } from "../Modal/Modal";
import Button from "../Button/Button";
import IdeaHeader from "../IdeaHeader/IdeaHeader";
import { useIdea } from "../../hooks/Ideas/useIdea";
import { Idea, Vote } from "../../types";
import { useNavigate } from "react-router-dom";
import { useSubmitVote } from "../../hooks/Votes/useSubmitVote";
import Comments from "../Comments/Comments/Comments";
import { useSubmitApproval } from "../../hooks/Approvals/useSubmitApproval";
import { useDeleteIdea } from "../../hooks/Ideas/useDeleteIdea";
import Loader from "../Loader/Loader";
import { useUpdateIdea } from "../../hooks/Ideas/useUpdateIdea";
import useUser from "../../hooks/Auth/useUser";
import { showErrorToast } from "../../utils/Toast"; // Import the toast utility

export default function ViewIdea({
  isAdmin,
  ideaId,
}: {
  isAdmin: boolean;
  ideaId: string;
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [isValid, setIsValid] = useState(true);
  const { idea, isError, isLoading } = useIdea(ideaId);
  const { approvalOfIdea } = useSubmitApproval();

  const navigate = useNavigate();
  const [tempIdea, setTempIdea] = useState<Idea | undefined>(idea);
  const { voteOnIdea } = useSubmitVote();
  const { deleteIdea } = useDeleteIdea();
  const { updateIdea } = useUpdateIdea();

  const [modalProps, setModalProps] = useState({
    showModal: false,
    header: "",
    body: "",
    buttons: [] as ButtonProps[],
  });

  // Sync tempIdea with idea when it changes
  useEffect(() => {
    setTempIdea(idea);
  }, [idea]);

  useEffect(() => {
    if (isError && !isLoading && !idea) {
      navigate("/404");
    }
  }, [idea, isError, isLoading, navigate]);

  const { userId } = useUser();

  const handleVote = useCallback(
    (vote: Vote) => {
      voteOnIdea(ideaId, userId!, vote.voteStatus);
    },
    [ideaId, userId, voteOnIdea]
  );

  // Update the form data in local state
  const onFormChange = (field: keyof Idea, value: Idea[keyof Idea]) => {
    if (!idea) {
      return;
    }
    setTempIdea((prevIdea) => ({
      ...(prevIdea ?? ({} as Idea)),
      [field]: value,
    }));
  };

  const handleValidationResult = (isValid: boolean) => {
    setIsValid(isValid); // Track validation status from ViewIdeaContent
  };

  const generateModalButtons: (confirmCallback: () => void) => ButtonProps[] = (
    confirmCallback: () => void
  ) => [
    {
      buttonText: "Cancel",
      buttonColor: "bg-AlburyCoral",
      size: "sm",
      textSize: "sm",
      onClick: () => setModalProps((old) => ({ ...old, showModal: false })),
    },
    {
      buttonText: "Yes",
      buttonColor: "bg-AlburyAqua",
      size: "sm",
      textSize: "sm",
      onClick: () => {
        confirmCallback();
        setModalProps((old) => ({ ...old, showModal: false }));
      },
    },
  ];

  const showModal = (
    header: string,
    body: string,
    confirmCallback: () => void
  ) => {
    setModalProps({
      showModal: true,
      header,
      body,
      buttons: generateModalButtons(confirmCallback),
    });
  };

  const buttons = (
    <div className="flex justify-between py-2">
      <div>
        <IdeaHeader />
      </div>

      {isAdmin && (
        <div className="grid items-stretch justify-end">
          <div className="flex gap-4 ">
            {isEditing ? (
              <>
                {!idea?.approval?.isApproved && (
                  <Button
                    size="sm"
                    fontSize="sm"
                    onClick={() => {
                      if (!isValid) {
                        showErrorToast(
                          "Please fill in all required fields before approval."
                        );
                        return;
                      }
                      showModal(
                        "Approve",
                        "Are you sure you want to approve this idea and save all progress? Once an idea has been approved, it will be visible to all users.",
                        () => {
                          approvalOfIdea(idea?.id ?? "", userId!);
                          if (tempIdea) {
                            updateIdea(idea?.id ?? "", tempIdea);
                          }
                          setIsEditing(false);
                        }
                      );
                    }}
                  >
                    Approve Idea
                  </Button>
                )}

                <IconButton
                  icon={<XIcon />}
                  tooltip="Discard Changes"
                  onClick={() =>
                    showModal(
                      "Cancel",
                      "Are you sure you want to cancel? All unsaved progress will be lost.",
                      () => {
                        setIsEditing(false);
                        setTempIdea(idea);
                      }
                    )
                  }
                />
                <IconButton
                  icon={<Save />}
                  tooltip="Save Changes"
                  onClick={() => {
                    if (!isValid) {
                      showErrorToast(
                        "Please fill in all required fields before saving."
                      );
                      return;
                    }
                    if (tempIdea) {
                      updateIdea(idea?.id ?? "", tempIdea); // Save the updated idea to the database
                    }
                    setIsEditing(false);
                  }}
                />
              </>
            ) : (
              <>
                <IconButton
                  icon={<PencilLineIcon />}
                  onClick={() => setIsEditing(true)}
                />
                <IconButton
                  icon={<Trash2 />}
                  tooltip="Delete Idea"
                  onClick={() =>
                    showModal(
                      "Delete",
                      "Are you sure you wish to permanently delete this idea? Please note this action cannot be undone.",
                      () => {
                        deleteIdea(idea?.id ?? "");
                        navigate("/");
                      }
                    )
                  }
                />
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );

  if (isLoading) {
    return (
      <>
        <IdeaHeader />
        <div className="flex items-center justify-center w-full h-full">
          <Loader isLoading={true} size={"2xl"}>
            <></>
          </Loader>
        </div>
      </>
    );
  }

  return (
    <>
      <Modal {...modalProps} />
      {isEditing ? (
        <EditIdeaContent
          idea={tempIdea ?? ({} as Idea)} // Pass the updated idea to EditIdeaContent
          isAdmin={isAdmin}
          onInputChange={onFormChange} // Pass the change handler
          buttons={buttons}
          handleVote={handleVote}
          userId={idea?.userId ?? ""}          
          validateFields={handleValidationResult}
        />
      ) : (
        <ViewIdeaContent
          idea={idea ?? ({} as Idea)}
          isAdmin={isAdmin}
          comments={
            <Comments comments={idea?.comments} id={ideaId} userId={userId ?? ""} />
          }
          commentCount={idea?.comments?.length ?? 0}
          buttons={buttons}
          handleVote={handleVote}
          userId={userId ?? ""}
        />
      )}
    </>
  );
}
