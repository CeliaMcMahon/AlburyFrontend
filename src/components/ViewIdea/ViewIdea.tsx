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

  const { userId, isLoading: userLoading } = useUser();

  const handleVote = useCallback(
    (vote: Vote) => {
      if (!userId || userLoading) {
        return;
      }
      voteOnIdea(ideaId, userId, vote.voteStatus);
    },
    [ideaId, userId, userLoading, voteOnIdea]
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

  const handleBackClick = () => {
    if (isEditing) {
      showModal(
        "Leaving?",
        "Are you sure you want to return to the Ideas page? All unsaved progress will be lost.",
        () => {
          setIsEditing(false);
          setTempIdea(idea);
          navigate("/");
        }
      )
    } else {
      navigate("/");
    }
  }

  const buttons = (
      <div className={`py-2 ${isEditing && !idea?.approval?.isApproved ? 'space-y-4 lg:space-y-0 lg:flex lg:justify-between' : 'flex justify-between'}`}>
      <div>
        <IdeaHeader onClick={handleBackClick} />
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
                    isDisabled={!isValid}
                    onClick={() => {
                      showModal(
                        "Approve",
                        "Are you sure you want to approve this idea and save all progress? Once an idea has been approved, it will be visible to all users.",
                        () => {
                          if (userLoading || !userId) {
                            return;
                          }
                          approvalOfIdea(idea?.id ?? "", userId);
                          if (tempIdea) {
                            console.log("approved idea", tempIdea);                      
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
                  isDisabled={!isValid}
                  onClick={() => {
                    if (tempIdea) {
                      console.log("updated idea", tempIdea);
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
                      async () => {
                        await deleteIdea(idea?.id ?? "");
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
            <Comments
              comments={idea?.comments?.slice().reverse()}
              id={ideaId}
              userId={userId ?? ""}
            />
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
