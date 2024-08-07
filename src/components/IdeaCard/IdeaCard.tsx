import {
  BarChart,
  ChevronRight,
  Lightbulb,
  LucideMessageCircle,
  ThumbsDown,
  ThumbsUp,
} from "lucide-react";
import Title from "../Typography/Title";
import Text from "../Typography/Text";

/**
 * Idea List Item, Displays an idea for use in a List.
 * @param Object Object
 * @param title Title of the Idea
 * @param body Body text of the Idea
 *  @param upvotes Number of upvotes
 *  @param commentCount number of comments
 *  @param downVotes number of downVotes
 *  @param onClick OnClick handler for the row
 *  @param ideaScore (optional) Idea Score when present shows the icon and value for Idea score
 *  @param asignee (optional) when present shows the asignee
 * @returns ReactNode List Item for an Idea
 *
 */
export function IdeaCard({
  title,
  body,
  upvotes,
  commentCount,
  downVotes,
  onClick,
  ideaScore,
  asignee,
}: {
  title: string;
  body: string;
  upvotes: number;
  downVotes: number;
  onClick: () => void;
  commentCount: number;
  ideaScore?: number;
  asignee?: string;
}) {
  return (
    <div
      role="button"
      className="w-full grid grid-cols-[80px_1fr_70px] min-h-[100px] 
        border border-slate-300 cursor-pointer rounded
         hover:bg-AlburyAqua/5 dropshadow"
      onClick={() => {
        onClick();
      }}
      onKeyDown={(e) => {
        e.code === "Enter" && onClick();
      }}
      aria-roledescription="Visit Idea"
      tabIndex={-1}
    >
      <div className="bg-AlburyAqua w-[60px] h-full col-span-1"></div>
      <div className="flex flex-col gap-3 p-2">
        <Title>{title}</Title>
        <Text>{body}</Text>
        <span className="flex items-center gap-6">
          <div className="flex items-center justify-center gap-2 font-bold">
            <ThumbsUp />
            {upvotes}
          </div>
          <div className="flex items-center justify-center gap-2 font-bold ">
            <ThumbsDown />
            {downVotes}
          </div>
          <div className="flex items-center justify-center gap-2 font-bold ">
            <LucideMessageCircle />
            {commentCount}
          </div>
          {ideaScore && (
            <div className="flex items-center justify-center gap-2 font-bold ">
              <Lightbulb />
              {ideaScore}
            </div>
          )}
          {asignee && (
            <div className="flex items-center justify-center gap-2 font-bold ">
              <BarChart />
              {asignee}
            </div>
          )}
        </span>
      </div>
      <div className="flex items-center justify-center ">
        <ChevronRight />
      </div>
    </div>
  );
}

export default IdeaCard;
