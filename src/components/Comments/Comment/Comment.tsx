import { ReactElement, useState } from "react";
import TimeAgo from "timeago-react";

import Text from "../../Typography/Text";
import useUsername from "../../../hooks/Auth/useUsername";
import useUser from "../../../hooks/Auth/useUser";
import IconButton from "../../IconButton/IconButton";
import { Trash2Icon } from "lucide-react";
import { useDeleteComment } from "../../../hooks/Comments/useDeleteComment";
import Modal from "../../Modal/Modal";

/**
 * Commment Component
 * Renders a comment with a user, timestamp, and message.
 *
 * @param {string} id - The identifier of the comment itself. Used to stablize the list.
 * @param {string} userId - The user Id of the person posting the comment.
 * @param {string} ideaId - The idea Id that the comment is associated with.
 * @param {Date} timePosted - The timestamp at which the message was posted.
 * @param {string} message - The main content of the comment.
 */

const Comment = ({
  id,
  userId,
  ideaId,
  timePosted,
  message,
}: {
  id: string;
  userId: string;
  ideaId: string;
  timePosted: Date;
  message: string;
}): ReactElement => {
  const username = useUsername(userId);
  const { isAdmin } = useUser();
  const { deleteComment, isPending } = useDeleteComment();
  const [showModal, setShowModal] = useState(false);
  return (
    <div key={id} className="box-border py-2">
      <div className="flex items-center justify-start space-x-10">
        <div className="flex gap-5">
          <div className="underline">
            {username.isLoading ? "-" : username.username}
          </div>

          <TimeAgo datetime={timePosted} />
          {isAdmin && (
            <IconButton
              onClick={() => {
                setShowModal(true);
              }}
              icon={<Trash2Icon />}
              size="sm"
              tooltip="Delete comment"
              className={`hover:opacity-100 opacity-35 ${
                isPending ? "cursor-not-allowed" : ""
              }`}
              isDisabled={isPending}
            />
          )}
        </div>
      </div>
      <div className="text-sm text-left break-words">
        <Text>{message}</Text>
      </div>
      <Modal
        header="Delete"
        body="Are you sure you wish to permanently delete this comment? Please note this action cannot be undone."
        buttons={[
          {
            onClick: () => {
              setShowModal(false);
            },
            buttonColor: "bg-AlburyAqua",
            buttonText: "No",
            size: "sm",
            textSize: "sm",
          },
          {
            onClick: async () => {
              await deleteComment(ideaId, id);
              setShowModal(false);
            },
            buttonColor: "bg-AlburyCoral",
            buttonText: "Yes",
            size: "sm",
            textSize: "sm",
          },
        ]}
        showModal={showModal}
      />
    </div>
  );
};

export default Comment;
