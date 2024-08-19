import { ComponentProps } from "react";
import { useIdeas } from "../../hooks/Ideas/useIdeas";
import IdeaCardSkeleton from "../IdeaCardSkeleton/IdeaCardSkeleton";
import IdeaCard from "../IdeaCard/IdeaCard";

interface IdeaListProps extends ComponentProps<"div"> {
  // The number of loading skeletons to display while the component is fetching ideas.
  loadingSkeletonCount?: number;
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
    // TODO: Implement navigation to idea detail page.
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
