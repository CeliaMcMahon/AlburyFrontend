import { ComponentProps, useEffect, useMemo, useState } from "react";
import { useIdeas } from "../../hooks/Ideas/useIdeas";
import IdeaCardSkeleton from "../IdeaCardSkeleton/IdeaCardSkeleton";
import IdeaCard from "../IdeaCard/IdeaCard";
import Text from "../Typography/Text";
import { useStage } from "../../hooks/Stages/useStages";
import useUser from "../../hooks/Auth/useUser";
import { useNavigate } from "react-router-dom";

/**
 * Props for the IdeaList component.
 */
interface IdeaListProps extends ComponentProps<"div"> {
  loadingSkeletonCount?: number;
}

/**
 * The name of the stage that indicates an idea has been rejected.
 */
const RejectedStageName = "Not Progressing";

/**
 * Sorting options for the idea list.
 */
enum SortOrder {
  Newest = "Newest",
  Oldest = "Oldest",
  MostVotes = "MostVotes",
  HighestScore = "HighestScore",
  Stage = "Stage",
}

/**
 * The order of stages in the system.
 */
const stageOrderMap: { [key: string]: number } = {
  Unassigned: 0,
  "Pending Panel": 1,
  "Scheduled for Panel": 2,
  "Ideas Nursery – Grow and Nurture": 3,
  "Scoping Stage": 4,
  Development: 5,
  "Testing and Validation": 6,
  Launch: 7,
  "PIR – Benefits Realisation": 8,
  Completed: 9,
  "Not Progressing": 10,
};

/**
 * Display a list of IdeaCards for each idea in the system with controls for sorting and showing / hiding rejected ideas.
 * @param className Additional classes to apply to the component. Can be used by the caller to
 * apply custom styles.
 * @param loadingSkeletonCount The number of loading skeletons to display while the ideas are loading.
 * @returns
 */
export function IdeaList({
  className,
  loadingSkeletonCount = 5,
}: IdeaListProps) {
  const outerClassName = `flex flex-col gap-2 ${className ?? ""}`;
  const { ideas, isLoading, isError, error } = useIdeas();
  const { stages } = useStage();
  const [sortOrder, setSortOrder] = useState<SortOrder>( //default sort order from local storage
    (localStorage.getItem("ideaListSortOrder") as SortOrder) || SortOrder.Newest
  );
  const [showRejected, setShowRejected] = useState(false);
  const navigate = useNavigate();
  const { isAdmin } = useUser();

  const handleSortChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    //set local storage
    localStorage.setItem("ideaListSortOrder", event.target.value);

    setSortOrder(event.target.value as SortOrder);
  };

  const rejectedStage = useMemo(() => {
    if (!stages) return null;
    return stages.find((stage) => stage.name === RejectedStageName);
  }, [stages]);

  const sortedIdeas = useMemo(() => {
    if (!ideas || !rejectedStage) return [];

    const filteredIdeas = isAdmin
      ? showRejected
        ? ideas //Admin can see all ideas if showRejected is true
        : ideas.filter((idea) => idea.stageId !== rejectedStage?.id) // Admin filters out rejected ideas
      : ideas.filter(
          (idea) =>
            idea.stageId !== rejectedStage?.id && idea.approval?.isApproved
        ); // Non-admin filters out rejected and not approved

    return filteredIdeas.sort((a, b) => {
      switch (sortOrder) {
        case SortOrder.Newest:
          return (
            new Date(b.createdDate).getTime() -
            new Date(a.createdDate).getTime()
          );
        case SortOrder.Oldest:
          return (
            new Date(a.createdDate).getTime() -
            new Date(b.createdDate).getTime()
          );
        case SortOrder.MostVotes:
          return (b?.votes?.length ?? 0) - (a?.votes?.length ?? 0);
        case SortOrder.HighestScore:
          return b.innovationScore - a.innovationScore;
        case SortOrder.Stage: {
          const stageA =
            stages?.find((stage) => stage.id === a.stageId)?.name ?? "";
          const stageB =
            stages?.find((stage) => stage.id === b.stageId)?.name ?? "";

          const stageAIndex = stageOrderMap[stageA] ?? Infinity; // Fallback to Infinity if the stage is not found
          const stageBIndex = stageOrderMap[stageB] ?? Infinity;

          return stageAIndex - stageBIndex;
        }
        default:
          return 0;
      }
    });
  }, [ideas, rejectedStage, showRejected, sortOrder]);

  const handleOnClick = (id: string) => {
    navigate(`/idea/${id}`);
  };

  useEffect(() => {
    if (isError) {
      navigate("/error/Idea_Loading");
    }
  }, [error, isError, navigate]);

  if (isLoading) {
    return (
      <div data-testid="loading-skeleton" className={outerClassName}>
        {[...Array(loadingSkeletonCount)].map((_, index) => (
          <IdeaCardSkeleton key={index} />
        ))}
      </div>
    );
  }
  return (
    <div className={outerClassName}>
      <div className="flex flex-row justify-between">
        <div className="flex flex-row items-center justify-center gap-4">
          {isAdmin && (
            <input
              id="show-rejected"
              type="checkbox"
              className="w-6 h-6"
              checked={showRejected}
              onChange={() => setShowRejected(!showRejected)}
            />
          )}
          {isAdmin && (
            <label htmlFor="show-rejected">
              <Text>Show Rejected</Text>
            </label>
          )}
        </div>
        <select
          className="text-black p-2 md:w-[260px] w-[150px] border border-black"
          onChange={(e) => handleSortChange(e)}
          value={sortOrder}
        >
          <option className="text-inherit" value={SortOrder.Newest}>
            Newest
          </option>
          <option value={SortOrder.Oldest}>Oldest</option>
          <option value={SortOrder.MostVotes}>Most Votes</option>
          {isAdmin && (
            <option value={SortOrder.HighestScore}>Highest Score</option>
          )}
          {isAdmin && <option value={SortOrder.Stage}>Stage</option>}
        </select>
      </div>
      <div data-testid="idea-wrapper" className="flex flex-col gap-2">
        {sortedIdeas.length === 0 && (
          <div>There are currently no ideas to display</div>
        )}
        {sortedIdeas.map((idea) => (
          <IdeaCard
            key={idea.id}
            title={idea.name}
            body={idea.description}
            isAdmin={isAdmin ?? false}
            stageId={idea.stageId}
            stages={stages ?? []}
            ideaScore={idea.innovationScore}
            upvotes={
              idea?.votes?.filter((vote) => vote.voteStatus === 1).length ?? 0
            }
            downVotes={
              idea?.votes?.filter((vote) => vote.voteStatus === -1).length ?? 0
            }
            commentCount={idea?.comments?.length ?? 0}
            onClick={() => handleOnClick(idea.id)}
          />
        ))}
      </div>
    </div>
  );
}

export default IdeaList;
