import { ReactElement, useRef } from "react";
import { CircleArrowLeft, Lightbulb, ThumbsDown, ThumbsUp } from "lucide-react";
import { useButton } from "react-aria";

/**
 * Idea Header - contains the non-destructive actions a user can take while viewing an idea
 *
 * @param {number} upvotes - The amount of upvotes attached to the selected idea.
 * @param {number} downVotes - The amount of downvotes attached to the selected idea.
 * @param {number} ideaScore - The idea score attached to the selected idea.
 * @param {boolean} hasUpvoted - Whether the user has previously upvoted the selected idea.
 * @param {boolean} hasDownVoted - Whether the user has previously downvoted the selected idea.
 * @param {boolean} hasIdeaVoted - Whether the user has previously idea voted the selected idea.
 * @param {function} onBack - Callback function to handle the back button action.
 * @param {function} onUpvote - Callback function to handle the upvote action.
 * @param {function} onDownvote - Callback function to handle the downvote action.
 * @param {function} onIdeaVote - Callback function to handle the idea vote action.
 */

const IdeaHeader = ({
  upvotes,
  downVotes,
  ideaScore,
  hasUpvoted,
  hasDownVoted,
  hasIdeaVoted,
  onBack,
  onUpvote,
  onDownVote,
  onIdeaVote,
}: {
  upvotes: number;
  downVotes: number;
  ideaScore: number;
  hasUpvoted: boolean;
  hasDownVoted: boolean;
  hasIdeaVoted: boolean;
  onBack: () => void;
  onUpvote: () => void;
  onDownVote: () => void;
  onIdeaVote: () => void;
}): ReactElement => {

  // aria button components for screenreader support - each uses its own reference
  const backButtonRef = useRef(null);
  const upvoteButtonRef = useRef(null);
  const downvoteButtonRef = useRef(null);
  const ideaVoteButtonRef = useRef(null);

  const { buttonProps: backButtonProps } = useButton({ onPress: onBack }, backButtonRef);
  const { buttonProps: upvoteButtonProps } = useButton({ onPress: onUpvote }, upvoteButtonRef);
  const { buttonProps: downvoteButtonProps } = useButton({ onPress: onDownVote }, downvoteButtonRef);
  const { buttonProps: ideaVoteButtonProps } = useButton({ onPress: onIdeaVote }, ideaVoteButtonRef);

  return (
    <div className="flex flex-col items-center sm:flex-row sm:justify-between">

      <button
        {...backButtonProps}
        ref={backButtonRef}
        className="flex mb-2 sm:mb-0"
      >
        <CircleArrowLeft />
        <p className="text-AlburyNavy">Back to All Ideas</p>
      </button>

      <div className="flex gap-4 align-right">

        <div className="flex gap-1 font-bold">
          <button {...upvoteButtonProps} ref={upvoteButtonRef}>
            <ThumbsUp            
              data-testid="thumbs-up"
            />
          </button>
          <p>{upvotes}</p>
        </div>

        <div className="flex gap-1 font-bold">
          <button {...downvoteButtonProps} ref={downvoteButtonRef}     className={`${hasDownVoted?"!stroke-white":" "}`}>
            <ThumbsDown                          
          
              fill={hasDownVoted ? "#000000" : "none"}
              fillOpacity={0.1}
              data-testid="thumbs-down"
            />
          </button>
          <p>{downVotes}</p>
        </div>

        <div className="flex gap-1 font-bold">
          <button {...ideaVoteButtonProps} ref={ideaVoteButtonRef}>
            <Lightbulb
              fill={hasIdeaVoted ? "#000000" : "none"}
              data-testid="lightbulb"
            />
          </button>
          <p>{ideaScore}</p>
        </div>

      </div>

    </div>
  );
};

export default IdeaHeader;