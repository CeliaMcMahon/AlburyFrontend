import { ComponentProps, useMemo, useState } from "react";
import { useIdeas } from "../../hooks/Ideas/useIdeas";
import IdeaCardSkeleton from "../IdeaCardSkeleton/IdeaCardSkeleton";
import IdeaCard from "../IdeaCard/IdeaCard";
import Text from "../Typography/Text";

interface IdeaListProps extends ComponentProps<"div"> {
  // The number of loading skeletons to display while the component is fetching ideas.
  loadingSkeletonCount?: number;
}

/**
 * Enum representing the sort order of ideas.
 */
enum SortOrder {
  Newest,
  Oldest,
  MostVotes,
  HighestScore,
  Stage,
}

/**
 * Component that displays a list of ideas.
 *
 * @param {IdeaListProps} props - The component props.
 * @returns {JSX.Element} A list of ideas or loading skeletons.
 */
export function IdeaList({
  className,
  loadingSkeletonCount = 5,
}: IdeaListProps) {
  const { ideas, isLoading, isError } = useIdeas();
  const [sortOrder, setSortOrder] = useState<SortOrder>(SortOrder.Newest);
  const [showRejected, setShowRejected] = useState(false);
  const outerClassName = `flex flex-col gap-2 ${className ? className : ""}`;

  const sortedIdeas = useMemo(() => {
    if (!ideas) {
      return [];
    }
    return ideas?.sort((a, b) => {
      switch (sortOrder) {
        case SortOrder.Newest:
          return new Date(b.createdDate).getTime() - new Date(a.createdDate).getTime();
        case SortOrder.Oldest:
          return new Date(a.createdDate).getTime() - new Date(b.createdDate).getTime();
        case SortOrder.MostVotes:
          return b.votes.length - a.votes.length;
        default:
          return 0;
      }
    })
  }, [ideas, sortOrder]);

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
    // Placeholder. TODO: Should be replaced with a proper error handling component or redirect to error page when built.
    return <div>Error</div>;
  }

  const handleOnClick = () => {
    // TODO: Implement navigation to idea detail page.
    console.log("Idea Clicked");
  };


  return (
    <div className={outerClassName}>
      <div className="flex flex-row justify-between">
        <div className="flex flex-row gap-4 justify-center items-center">
          <input id="show-rejected" type="checkbox" className="w-6 h-6" checked={showRejected} onChange={() => setShowRejected(!showRejected)} />
          <label htmlFor="show-rejected"><Text>Show Rejected</Text></label>
        </div>
        <select>
          <option value={SortOrder.Newest} onClick={() => setSortOrder(SortOrder.Newest)}>Newest</option>
          <option value={SortOrder.Oldest} onClick={() => setSortOrder(SortOrder.Oldest)}>Oldest</option>
          <option value={SortOrder.MostVotes} onClick={() => setSortOrder(SortOrder.MostVotes)}>Most Votes</option>
        </select>
      </div>
      {sortedIdeas?.map((idea) => (
        <IdeaCard
          key={idea.id}
          title={idea.name}
          body={idea.description}
          upvotes={idea.votes.filter((vote) => vote.voteStatus === 1).length}
          downVotes={idea.votes.filter((vote) => vote.voteStatus === -1).length}
          commentCount={idea.comments.length}
          onClick={() => handleOnClick()}
        />
      ))}
    </div>
  );
}

export default IdeaList;
