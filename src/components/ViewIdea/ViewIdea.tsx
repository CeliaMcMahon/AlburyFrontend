import { useCallback, useState } from "react";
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
import { useSubmitApproval } from "../../hooks/Approval/useSubmitApproval";

/**
 * Renders a page for viewing an idea. The page includes a title, description, and optional fields for benefits, innovation metrics, key stakeholders, and strategy alignment.
 *
 * @param {boolean} isAdmin - Indicates if the user has admin rights. Admins can edit the email field, while non-admins cannot.
 * @param {ReactNode} [comments] - Optional comments react node to be rendered on the page.
 * @param {number} [commentCount] - Optional comment count to be displayed on the page.
 * @returns {ReactElement} The ViewIdea component to be rendered.
 */
export default function ViewIdea({
  isAdmin,
  ideaId,
}: {
  isAdmin: boolean;
  ideaId: string;
}) {
  const [isEditing, setIsEditing] = useState(false);
  const { idea } = useIdea(ideaId);
  const { approvalOfIdea } = useSubmitApproval();

  const navigate = useNavigate();

  const [modalProps, setModalProps] = useState({
    showModal: false,
    header: "",
    body: "",
    buttons: [] as ButtonProps[],
  });

  // Todo replace with backend integration
  const updateIdea = (idea: Idea) => console.log("Updating Idea", idea);
  const deleteIdea = (ideaId: string) => console.log("Deleting Idea", ideaId);
  const userId = "84ac4d6d-de19-485a-9dc1-8a197ff1f890";

  const { voteOnIdea } = useSubmitVote();

  const handleVote = useCallback(
    (vote: Vote) => {
      console.log("Voting on Idea", vote);
      const x = async () => {
        voteOnIdea(ideaId, userId, vote.voteStatus);
      };
      x();
    },
    [ideaId, userId, voteOnIdea]
  );

  // Function to handle form changes
  const onFormChange = (field: keyof Idea, value: Idea[keyof Idea]) => {};

  // Modal button generators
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
                {(idea.approval?.isApproved ?? true) && (
                  <Button
                    size="sm"
                    fontSize="sm"
                    onClick={() =>
                      showModal(
                        "Approve",
                        "Are you sure you want to approve this idea and save all progress? Once an idea has been approved, it will be visible to all users.",
                        () => {
                          approvalOfIdea(idea.id, userId);
                          updateIdea(idea);
                          setIsEditing(false);
                        }
                      )
                    }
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
                      () => setIsEditing(false)
                    )
                  }
                />
                <IconButton
                  icon={<Save />}
                  tooltip="Save Changes"
                  onClick={() => {
                    updateIdea(idea);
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
                        deleteIdea(idea.id);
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

  return (
    <>
      <Modal {...modalProps} />
      {isEditing ? (
        <EditIdeaContent
          idea={idea}
          isAdmin={isAdmin}
          onInputChange={onFormChange}
          buttons={buttons}
          handleVote={handleVote}
          userId={userId}
        />
      ) : (
        <ViewIdeaContent
          idea={idea}
          isAdmin={isAdmin}
          comments={
            <Comments comments={idea?.comments} id={ideaId} userId={userId} />
          }
          commentCount={idea?.comments?.length ?? 0}
          buttons={buttons}
          handleVote={handleVote}
          userId={userId}
        />
      )}
    </>
  );
}
