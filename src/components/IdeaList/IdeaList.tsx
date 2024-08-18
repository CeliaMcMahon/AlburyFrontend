import { ComponentProps } from "react";
import { useIdeas } from "../../hooks/Ideas/useIdeas";
import IdeaCardSkeleton from "../IdeaCardSkeleton/IdeaCardSkeleton";
import IdeaCard from "../IdeaCard/IdeaCard";

interface IdeaListProps extends ComponentProps<"div"> {
  loadingSkeletonCount?: number;
}

/**
 * IdeaList component displays a list of ideas.
 *
 * @param {IdeaListProps} props - The component props.
 * @param {string} [props.className] - Tailwind CSS classes passed in from the parent to control layout styling.
 * @param {number} [props.loadingSkeletonCount=5] - Number of loading skeletons to show when loading. Default is 5.
 * @returns {JSX.Element} A list of ideas or loading skeletons.
 */
export function IdeaList({
  className,
  loadingSkeletonCount = 5,
}: IdeaListProps) {
  const { ideas, isLoading, isError } = useIdeas();
  const outerClassName = `flex flex-col gap-2 ${className ? className : ""}`;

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
    // TODO
    console.log("Idea Clicked");
  };

  return (
    <div className={outerClassName} role="list">
      {ideas?.map((idea) => (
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
