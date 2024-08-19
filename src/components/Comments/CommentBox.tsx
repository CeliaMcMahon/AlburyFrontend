import { ReactElement } from "react";
import IconButton from "../IconButton/IconButton";
import { Send } from "lucide-react";

/**
 * CommentBox component
 * Renders a comment box with a 'post' button
 * 
 * @param {Object} props - The component properties.
 * @param {string} [placerholderText] - The text that appears in an empty textarea box. The default is set to "Add a comment...".
 */
const CommentBox = ({
  placeholderText = "Add a comment...",
} : {
  placeholderText? : string;
}) : ReactElement => {

  const handleSend = () => {
    //send logic?
  }

  return (
    <div className="flex items-center border w-full">
      <textarea
      id="commentBox"
      placeholder={placeholderText}
      className="mr-1 min-h-24 w-full p-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:border-blue-500 sm:text-sm"
      />
      <IconButton onClick={handleSend} buttonIcon={Send} size="lg"></IconButton>
    </div>
  );
};

export default CommentBox;