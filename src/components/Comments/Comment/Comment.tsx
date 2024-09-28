import { ReactElement } from "react";
import TimeAgo from "timeago-react";

import Text from "../../Typography/Text";
import useUsername from "../../../hooks/Auth/useUsername";

/**
 * Commment Component
 * Renders a comment with a user, timestamp, and message.
 *
 * @param {string} id - The identifier of the comment itself. Used to stablize the list.
 * @param {string} userId - The user Id of the person posting the comment.
 * @param {Date} timePosted - The timestamp at which the message was posted.
 * @param {string} message - The main content of the comment.
 */

const Comment = ({
  id,
  userId,
  timePosted,
  message,
}: {
  id: string;
  userId: string;
  timePosted: Date;
  message: string;
}): ReactElement => {
  const username = useUsername(userId);
  return (
    <div key={id} className="box-border p-6">
      <div className="flex items-center justify-start space-x-10">
        <a className="underline">
          {username.isLoading ? "-" : username.username}
        </a>
        <TimeAgo datetime={timePosted} />
      </div>
      <div className="py-1 text-sm text-left break-words">
        <Text>{message}</Text>
      </div>
    </div>
  );
};

export default Comment;
