import { ComponentProps, useMemo, useState } from "react";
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
const RejectedStageNames = [
  "11. Not Aligned Strategically",
  "10. Duplicate - In Action",
];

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
  const { ideas, isLoading, isError } = useIdeas();
  const { stages } = useStage();
  const [sortOrder, setSortOrder] = useState<SortOrder>(SortOrder.Newest);
  const [showRejected, setShowRejected] = useState(false);
  const navigate = useNavigate();
  const { isAdmin } = useUser();  

  const rejectedStages = useMemo(() => {
    if (!stages) return [];
    return stages.filter((stage) => RejectedStageNames.includes(stage.name));
  }, [stages]);

  const sortedIdeas = useMemo(() => {
    if (!ideas || !rejectedStages) return [];

    const rejectedStageIds = rejectedStages.map((stage) => stage.id);

    const filteredIdeas = isAdmin
      ? showRejected
        ? ideas //Admin can see all ideas if showRejected is true
        : ideas.filter((idea) => !rejectedStageIds.includes(idea.stageId)) // Admin filters out rejected ideas
      : ideas.filter(
          (idea) =>
            !rejectedStageIds.includes(idea.stageId) &&
            idea.approval?.isApproved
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
        case SortOrder.Stage:
          return a?.stageId?.localeCompare(b?.stageId ?? "");
        default:
          return 0;
      }
    });
  }, [ideas, rejectedStages, showRejected, sortOrder]);

  if (isLoading) {
    return (
      <div data-testid="loading-skeleton" className={outerClassName}>
        {[...Array(loadingSkeletonCount)].map((_, index) => (
          <IdeaCardSkeleton key={index} />
        ))}
      </div>
    );
  }

  if (isError) {
    return <div>Error loading ideas</div>;
  }

  const handleOnClick = (id: string) => {
    navigate(`/idea/${id}`);
  };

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
          className="text-black p-2 w-[320px] border border-black"
          onChange={(e) => setSortOrder(e.target.value as SortOrder)}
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
