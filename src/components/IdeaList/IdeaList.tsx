import { ComponentProps, useMemo, useState } from "react";
import { useIdeas } from "../../hooks/Ideas/useIdeas";
import IdeaCardSkeleton from "../IdeaCardSkeleton/IdeaCardSkeleton";
import IdeaCard from "../IdeaCard/IdeaCard";
import Text from "../Typography/Text";
import useUser from "../../hooks/user/useUser";
import { useNavigate } from "react-router-dom";

/**
 * Props for the IdeaList component.
 */
/**
 * Props for the IdeaList component.
 */
interface IdeaListProps extends ComponentProps<"div"> {
  loadingSkeletonCount?: number;
}

/**
 * Sorting options for the idea list.
 */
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
  const { ideas, isLoading, isError } = useIdeas();
  const [sortOrder, setSortOrder] = useState<SortOrder>(SortOrder.Newest);
  const [showRejected, setShowRejected] = useState(false);
  const navigate = useNavigate();
  const outerClassName = `flex flex-col gap-2 ${className || ""}`;
  const { isAdmin } = useUser();

  const sortedIdeas = useMemo(() => {
    if (!ideas) return [];

    const filteredIdeas = showRejected
      ? ideas
      : ideas.filter((idea) => idea.approval?.isApproved ?? false);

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
  }, [ideas, sortOrder, showRejected]);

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
    console.log("Idea Clicked");
    navigate(`/idea/${id}`);
  };

  return (
    <div className={outerClassName}>
      <div className="flex flex-row justify-between">
        <div className="flex flex-row items-center justify-center gap-4">
          <input
            id="show-rejected"
            type="checkbox"
            role="checkbox"
            className="w-6 h-6"
            checked={showRejected}
            onChange={() => setShowRejected(!showRejected)}
          />
          <label htmlFor="show-rejected">
            <Text>Show Rejected</Text>
          </label>
        </div>
        <select
          className="text-black"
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
        {sortedIdeas.map((idea) => (
          <IdeaCard
            key={idea.id}
            title={idea.name}
            body={idea.description}
            upvotes={
              idea?.votes?.filter((vote) => vote.voteStatus === 1).length ?? 0
            }
            downVotes={
              idea?.votes?.filter((vote) => vote.voteStatus === -1).length ?? 0
            }
            commentCount={idea?.comments?.length ?? 0}
            onClick={() => handleOnClick(idea.id)}
            stageId={""}
            stages={[]}
            isAdmin={false}
          />
        ))}
      </div>
    </div>
  );
}

export default IdeaList;
