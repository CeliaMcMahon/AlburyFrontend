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
import { CapitaliseFirstLetter, idToString } from "../../utils/StringUtils";
import { Stage } from "../../types";
import { cleanStageName } from "../../utils/StageNameCleaner";

/**
 * Idea List Item, Displays an idea for use in a List.
 * @param Object Object
 * @param title Title of the Idea
 * @param body Body text of the Idea
 * @param upvotes Number of upvotes
 * @param commentCount number of comments
 * @param downVotes number of downVotes
 * @param onClick OnClick handler for the row
 * @param ideaScore (optional) Idea Score when present shows the icon and value for Idea score
 * @param stageId (optional) when present shows the stage ID of the idea
 * @param stages List of all possible stages (id, name, colour)
 * @param isAdmin Boolean indicating if the current user is an admin
 * @returns ReactNode List Item for an Idea
 */
export function IdeaCard({
  title,
  body,
  upvotes,
  commentCount,
  downVotes,
  onClick,
  ideaScore,
  stageId,
  stages,
  isAdmin,
}: {
  title: string;
  body: string;
  upvotes: number;
  downVotes: number;
  onClick: () => void;
  commentCount: number;
  ideaScore?: number;
  stageId: string;
  stages: Stage[]; // Array of all stages with ID, name, and colour
  isAdmin: boolean; // Flag to indicate if the user is an admin
}) {
  // Use idToString to get both name and colour for the stage
  const stage = stageId ? idToString(stageId, stages) : undefined;

  return (
    <div
      role="button"
      className="w-full grid grid-cols-[20px_1fr_10px] md:grid-cols-[80px_1fr_70px] max-h-[154px] lg:max-h-[134px]         
        border border-slate-300 cursor-pointer rounded
         hover:bg-AlburyAqua/20 dropshadow overflow-hidden"
      onClick={onClick}
      onKeyDown={(e) => {
        e.code === "Enter" && onClick();
      }}
      aria-roledescription="Visit Idea"
      tabIndex={-1}
    >
      {/* Colour bar: Admin sees stage colour, non-admin sees Albury Aqua */}
      <div
        className={`w-[20px] md:w-[60px] h-full col-span-1 ${
          !isAdmin ? "bg-AlburyAqua" : ""
        }`}
        style={{
          backgroundColor: isAdmin && stage?.colour ? stage.colour : undefined,
        }}
      ></div>

      <div className="flex flex-col gap-1 p-1 lg:p-2 md:gap-1">
        <Title>
          <div title={title} className="text-ellipsis line-clamp-1">
            {CapitaliseFirstLetter(title)}
          </div>
        </Title>
        <Text><div className="text-ellipsis line-clamp-2 min-h-[48px]">{body}</div></Text>
        <div className="flex flex-col lg:flex-row mt-0 lg:mt-1">
          <div className="flex items-center gap-6">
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

            {/* Check: Only show ideaScore for admins */}
            {isAdmin && ideaScore !== undefined && (
              <div className="flex items-center justify-center gap-2 font-bold">
                <Lightbulb />
                {ideaScore}
              </div>
            )}
          </div>

          {/* Check: Only show stage for admins and show it below for smaller screens */}
          {isAdmin && stage && (
            <div className="flex items-center justify-start gap-2 font-bold mt-2 lg:mt-0 lg:ml-4">
              <BarChart />
              {cleanStageName(stage.name)} {/* Display the stage name */}
            </div>
          )}
        </div>
      </div>
      <div className="hidden md:flex items-center justify-center">
        <ChevronRight />
      </div>
    </div>
  );
}

export default IdeaCard;
