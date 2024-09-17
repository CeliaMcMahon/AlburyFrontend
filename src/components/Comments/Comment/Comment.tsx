import { ReactElement } from "react";
import TimeAgo from "timeago-react";

import Text from "../../Typography/Text";

/**
 * Commment Component
 * Renders a comment with a user, timestamp, and message.
 *
 * @param {string} id - The identifier of the comment itself. Used to stablize the list.
 * @param {string} name - The name of the account posting the comment.
 * @param {string} userId - The identifier of the account.
 * @param {Date} timePosted - The timestamp at which the message was posted.
 * @param {string} message - The main content of the comment.
 */

const Comment = ({
  id,
  name,
  timePosted,
  message,
}: {
  id: string;
  name: string;
  timePosted: Date;
  message: string;
}): ReactElement => {


  return (
    <div key={id} className="box-border p-6">
      <div className="flex items-center justify-start space-x-40">
        <a className="underline">
          {name}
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
