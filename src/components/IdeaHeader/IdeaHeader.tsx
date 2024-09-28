import { ReactElement } from "react";
import { CircleArrowLeft } from "lucide-react";
import IconButton from "../IconButton/IconButton";
import { useNavigate } from "react-router-dom";

/**
 * Idea Header - contains the non-destructive actions a user can take while viewing an idea
 */

const IdeaHeader = (): ReactElement => {
  const navigate = useNavigate();
  return (
    <IconButton
      icon={<CircleArrowLeft />}
      onClick={function (): void {
        navigate("/");
      }}
    >
      <p className="text-AlburyNavy ml-2">Back to All Ideas</p>
    </IconButton>
  );
};

export default IdeaHeader;
