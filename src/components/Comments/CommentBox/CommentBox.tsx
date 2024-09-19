import { ReactElement, useState } from "react";
import IconButton from "../../IconButton/IconButton";
import { Send } from "lucide-react";

/**
 * CommentBox component
 * Renders a comment box with a 'post' button
 *
 * @param {Object} props - The component properties.
 * @param {string} [placerholderText] - The text that appears in an empty textarea box. The default is set to "Add a comment...".
 * @param {function} props.onClick - The function to call when the post button is clicked.
 */
const CommentBox = ({
  placeholderText = "Add a comment...",
  onClick,
}: {
  placeholderText?: string;
  onClick: (commentData: string) => void;
}): ReactElement => {
  const [comment, setComment] = useState<string>("");

  //handlePost - Handles the comment submission
  //If the field is not empty, the comment is passed to the onClick function of the CommentBox component and clears the input field
  const handlePost = () => {
    if (comment.trim() != "") {
      onClick(comment);
      setComment("");
    }
  };

  return (
    <div className="flex items-center w-full">
      <textarea
        id="commentBox"
        placeholder={placeholderText}
        value={comment}
        onChange={(e) => {
          setComment(e.target.value);
        }}
        className={"mr-1 min-h-24 w-full p-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:border-blue-500 sm:text-sm"}
      />
      <IconButton
        onClick={handlePost}
        tooltip={"Post Comment"}
        icon={<Send />}
        size="lg"
        isDisabled={!comment.trim()}
      ></IconButton>
    </div>
  );
};

export default CommentBox;
