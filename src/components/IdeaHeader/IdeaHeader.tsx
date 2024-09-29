import { ReactElement } from "react";
import { CircleArrowLeft } from "lucide-react";
import IconButton from "../IconButton/IconButton";
import { useNavigate } from "react-router-dom";

/**
 * Idea Header - contains the non-destructive actions a user can take while viewing an idea
 * 
 * @param {function} [props.onClick] - The function to call when the back button is clicked
 */

const IdeaHeader = ({
  onClick,
}: {
  onClick?: () => void;
}): ReactElement => {
  const navigate = useNavigate();
  return (
    <IconButton
      icon={<CircleArrowLeft />}
      onClick={function (): void {
        if(onClick) {
          onClick();
        } else {
          navigate("/");
        }
      }}
    >
      <p className="text-AlburyNavy ml-2">Back to All Ideas</p>
    </IconButton>
  );
};

export default IdeaHeader;
