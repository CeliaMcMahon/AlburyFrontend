import { ReactElement, useState } from "react";
import { CircleArrowLeft, Lightbulb, ThumbsDown, ThumbsUp } from "lucide-react";

/**
 * Idea Header - contains the non-destructive actions a user can take while viewing an idea
 *
 * @param {number} upvotes - The amount of upvotes attached to the selected idea.
 * @param {number} downVotes - The amount of downvotes attached to the selected idea.
 * @param {number} ideaVotes - The amount of idea votes attached to the selected idea.
 * @param {number} hasUpvoted - Whether the user has previously upvoted the selected idea.
 * @param {number} hasDownVoted - Whether the user has previously downvoted the selected idea.
 * @param {number} hasIdeaVoted - Whether the user has previously idea voted the selected idea.
 */

const IdeaHeader = ({
  upvotes,
  downVotes,
  ideaScore,
  hasUpvoted,
  hasDownVoted,
  hasIdeaVoted,
}: {
  upvotes: number;
  downVotes: number;
  ideaScore: number;
  hasUpvoted: boolean;
  hasDownVoted: boolean;
  hasIdeaVoted: boolean;
}): ReactElement => {

  const [isUpvoted, setIsUpvoted] = useState(hasUpvoted);
  const [upvoteCount, setUpvoteCount] = useState(upvotes);

  const [isDownVoted, setIsDownVoted] = useState(hasDownVoted);
  const [downVoteCount, setDownVoteCount] = useState(downVotes);

  const [isIdeaVoted, setIsIdeaVoted] = useState(hasIdeaVoted);
  const [ideaScoreCount, setIdeaScoreCount] = useState(ideaScore);
  

  //this parseVote function takes in one of the above sets of voting information, and applies them to the page.
  //there are probably more optimal ways to do this, but all of them make the code less readable than it already is.
  //basically, just look at what's happening in handleVote, it explains the logic much better.
  const parseVote = (
    isVoted: boolean,
    setIsVoted: React.Dispatch<React.SetStateAction<boolean>>,
    setVoteCount: React.Dispatch<React.SetStateAction<number>>
  ) => {
    if (!isVoted) {
      setVoteCount((lastUpvoteCount) => {
        return lastUpvoteCount + 1;
      });
      setIsVoted(() => {
        return true;
      });
    } else {
      setVoteCount((lastUpvoteCount) => {
        return lastUpvoteCount - 1;
      });
      setIsVoted(() => {
        return false;
      });
    }
  };

  const handleVote = (voteType: string) => {
    const upvoteCollides = voteType === "DownVote" && isUpvoted;
    const downVoteCollides = voteType === "Upvote" && isDownVoted;

    if (voteType === "IdeaVote") {
      parseVote(isIdeaVoted, setIsIdeaVoted, setIdeaScoreCount);
    }

    if (voteType === "Upvote" || upvoteCollides) {
      parseVote(isUpvoted, setIsUpvoted, setUpvoteCount);
    }

    if (voteType === "DownVote" || downVoteCollides) {
      parseVote(isDownVoted, setIsDownVoted, setDownVoteCount);
    }
  };

  return (
    <span className="flex justify-center items-center gap-6">
      <div
        className="flex items-center justify-center gap-1"
      >
        <CircleArrowLeft />
        <p className="text-AlburyNavy">Back to All Ideas</p>
      </div>

      <div></div>

      <div className="flex items-center justify-center gap-2 font-bold">
        <ThumbsUp
          fill={isUpvoted ? "#000000" : "none"}
          onClick={() => handleVote("Upvote")}
          data-testid="thumbs-up"
        />
        <p>{upvoteCount}</p>
      </div>

      <div className="flex items-center justify-center gap-2 font-bold ">
        <ThumbsDown
          fill={isDownVoted ? "#000000" : "none"}
          onClick={() => handleVote("DownVote")}
          data-testid="thumbs-down"
        />
        <p>{downVoteCount}</p>
      </div>

      <div className="flex items-center justify-center gap-2 font-bold ">
        <Lightbulb
          fill={isIdeaVoted ? "#000000" : "none"}
          onClick={() => handleVote("IdeaVote")}
          data-testid="lightbulb"
        />
        <p>{ideaScoreCount}</p>
      </div>
    </span>
  );
};

export default IdeaHeader;
