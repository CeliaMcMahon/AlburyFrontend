import { ReactElement } from "react";
import { CircleArrowLeft } from "lucide-react";
import IconButton from "../IconButton/IconButton";

/**
 * Idea Header - contains the non-destructive actions a user can take while viewing an idea
 */

const IdeaHeader = (): ReactElement => {
  return (
      <IconButton
        icon={<CircleArrowLeft />}        
        onClick={function (): void {
          throw new Error("Function not implemented.");
        }}
      >
        <p className="text-AlburyNavy">Back to All Ideas</p>
      </IconButton>
  );
};

export default IdeaHeader;
