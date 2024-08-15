import { ReactElement } from "react";
import TimeAgo from "timeago-react";

import Text from "../Typography/Text";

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
  userId,
  timePosted,
  message,
}: {
  id: string;
  name: string;
  userId: string;
  timePosted: Date;
  message: string;
}): ReactElement => {

  //this div assumes that the accounts will be located in a specific branch - if this is to be added, update this to match the format!
  //const referenceLink = "users/" + id;
  //add to <a>: href={referenceLink}

  return (
    <div key={id} className="p-6 box-border">
      <div className="flex justify-start items-center space-x-40">
        <a className="underline">
          {name}
        </a>
        <TimeAgo datetime={timePosted} />
      </div>
      <div className="text-left break-words text-sm py-1">
        <Text>{message}</Text>
      </div>
    </div>
  );
};

export default Comment;
