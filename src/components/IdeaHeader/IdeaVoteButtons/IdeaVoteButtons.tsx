import { ReactElement } from "react";
import { Lightbulb } from "lucide-react";
import IconButton from "../../IconButton/IconButton";
import { useSubmitVote } from "../../../hooks/Votes/useSubmitVote";

/**
 * Idea Header - contains the non-destructive actions a user can take while viewing an idea
 *
 * @param {number} upVotes - The amount of upVotes attached to the selected idea.
 * @param {number} downVotes - The amount of downvotes attached to the selected idea.
 * @param {number} ideaScore - The idea score attached to the selected idea.
 * @param {boolean} hasUpvoted - Whether the user has previously upvoted the selected idea.
 * @param {boolean} hasDownVoted - Whether the user has previously downvoted the selected idea.
 * @param {function} onIdeaVote - Callback function to handle the idea vote action.
 */

const IdeaVoteButtons = ({
  upVotes,
  downVotes,
  ideaScore,
  hasUpvoted,
  hasDownVoted,
  showIdeaScore,
  readonlyButtons = false,
  ideaId,
  userId,
}: {
  upVotes: number;
  downVotes: number;
  ideaScore: number;
  hasUpvoted: boolean;
  hasDownVoted: boolean;
  showIdeaScore: boolean;
  readonlyButtons?: boolean;
  ideaId: string;
  userId: string;
}): ReactElement => {
  const { voteOnIdea, isPending: isLoading } = useSubmitVote();

  const ThumbFilled = (
    <>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="100%"
        height="100%"
        fill="currentColor"
        viewBox="0 0 16 16"
      >
        <path d="M6.956 1.745C7.021.81 7.908.087 8.864.325l.261.066c.463.116.874.456 1.012.965.22.816.533 2.511.062 4.51a10 10 0 0 1 .443-.051c.713-.065 1.669-.072 2.516.21.518.173.994.681 1.2 1.273.184.532.16 1.162-.234 1.733q.086.18.138.363c.077.27.113.567.113.856s-.036.586-.113.856c-.039.135-.09.273-.16.404.169.387.107.819-.003 1.148a3.2 3.2 0 0 1-.488.901c.054.152.076.312.076.465 0 .305-.089.625-.253.912C13.1 15.522 12.437 16 11.5 16H8c-.605 0-1.07-.081-1.466-.218a4.8 4.8 0 0 1-.97-.484l-.048-.03c-.504-.307-.999-.609-2.068-.722C2.682 14.464 2 13.846 2 13V9c0-.85.685-1.432 1.357-1.615.849-.232 1.574-.787 2.132-1.41.56-.627.914-1.28 1.039-1.639.199-.575.356-1.539.428-2.59z" />
      </svg>
    </>
  );
  const thumbIconNormal = (
    <>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="100%"
        height="100%"
        fill="currentColor"
        viewBox="0 0 16 16"
      >
        <path d="M8.864.046C7.908-.193 7.02.53 6.956 1.466c-.072 1.051-.23 2.016-.428 2.59-.125.36-.479 1.013-1.04 1.639-.557.623-1.282 1.178-2.131 1.41C2.685 7.288 2 7.87 2 8.72v4.001c0 .845.682 1.464 1.448 1.545 1.07.114 1.564.415 2.068.723l.048.03c.272.165.578.348.97.484.397.136.861.217 1.466.217h3.5c.937 0 1.599-.477 1.934-1.064a1.86 1.86 0 0 0 .254-.912c0-.152-.023-.312-.077-.464.201-.263.38-.578.488-.901.11-.33.172-.762.004-1.149.069-.13.12-.269.159-.403.077-.27.113-.568.113-.857 0-.288-.036-.585-.113-.856a2 2 0 0 0-.138-.362 1.9 1.9 0 0 0 .234-1.734c-.206-.592-.682-1.1-1.2-1.272-.847-.282-1.803-.276-2.516-.211a10 10 0 0 0-.443.05 9.4 9.4 0 0 0-.062-4.509A1.38 1.38 0 0 0 9.125.111zM11.5 14.721H8c-.51 0-.863-.069-1.14-.164-.281-.097-.506-.228-.776-.393l-.04-.024c-.555-.339-1.198-.731-2.49-.868-.333-.036-.554-.29-.554-.55V8.72c0-.254.226-.543.62-.65 1.095-.3 1.977-.996 2.614-1.708.635-.71 1.064-1.475 1.238-1.978.243-.7.407-1.768.482-2.85.025-.362.36-.594.667-.518l.262.066c.16.04.258.143.288.255a8.34 8.34 0 0 1-.145 4.725.5.5 0 0 0 .595.644l.003-.001.014-.003.058-.014a9 9 0 0 1 1.036-.157c.663-.06 1.457-.054 2.11.164.175.058.45.3.57.65.107.308.087.67-.266 1.022l-.353.353.353.354c.043.043.105.141.154.315.048.167.075.37.075.581 0 .212-.027.414-.075.582-.05.174-.111.272-.154.315l-.353.353.353.354c.047.047.109.177.005.488a2.2 2.2 0 0 1-.505.805l-.353.353.353.354c.006.005.041.05.041.17a.9.9 0 0 1-.121.416c-.165.288-.503.56-1.066.56z" />
      </svg>
    </>
  );

  return (
    <div
      className={`flex gap-5 col-span-2 align-right ${
        !showIdeaScore ? "justify-between" : "justify-between"
      }`}
    >
      <div className="flex items-center gap-1 font-bold">
        <IconButton
          onClick={async () => {
            await voteOnIdea(ideaId, userId, 1);
          }}
          size="lg"
          isDisabled={readonlyButtons || isLoading}
          textSize="lg"
          icon={
            <div
              className={`${
                readonlyButtons ? "cursor-not-allowed" : "cursor-pointer"
              } ${isLoading ? "animate-pulse !cursor-wait" : ""}`}
            >
              {hasUpvoted ? ThumbFilled : thumbIconNormal}
            </div>
          }
        >
          <p className="w-[3ch]">{upVotes}</p>
        </IconButton>
      </div>

      <div className="flex items-center justify-start gap-1 font-bold bg-">
        <IconButton
          onClick={async () => {
            await voteOnIdea(ideaId, userId, -1);
          }}
          size="lg"
          textSize="lg"
          isDisabled={readonlyButtons || isLoading}
          icon={
            <div
              className={
                "rotate-180 " +
                `${readonlyButtons ? "cursor-not-allowed" : "cursor-pointer"} ${
                  isLoading ? "animate-pulse !cursor-wait" : ""
                }`
              }
            >
              {hasDownVoted ? ThumbFilled : thumbIconNormal}
            </div>
          }
        >
          <p className="w-[3ch]">{downVotes}</p>
        </IconButton>
      </div>

      {showIdeaScore ? (
        <div className="flex items-center gap-1 font-bold ">
          <Lightbulb className="w-fit h-9" data-testid="lightbulb" />
          <p className="w-[3ch] text-lg">{ideaScore}</p>
        </div>
      ) : (
        <div className="w-[55px]"></div>
      )}
    </div>
  );
};

export default IdeaVoteButtons;
