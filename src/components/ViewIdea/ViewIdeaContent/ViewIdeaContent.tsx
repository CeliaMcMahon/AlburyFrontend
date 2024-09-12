import { ReactNode } from "react";
import { Title, SubTitle } from "../../Typography";
import { SideBarElement } from "../SideBarElement/SideBarElement";
import { ViewIdeaLayout } from "../ViewIdeaLayout/ViewIdeaLayout";
import { Idea, Vote } from "../ViewIdea";
import IdeaVoteButtons from "../../IdeaHeader/IdeaVoteButtons/IdeaVoteButtons";

//!todo: when types are added swap out for IDEA
export function ViewIdeaContent({
  idea,
  isAdmin,
  buttons,
  comments,
  commentCount,
  userId,
  handleVote,
}: {
  idea: Idea;
  buttons: ReactNode;
  isAdmin: boolean;
  comments: ReactNode;
  commentCount?: number;
  userId: string;
  handleVote: (vote: Vote) => void;
}) {
  const mainColumnContent = (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        {buttons}
        
        <Title>{idea?.name}</Title>
        <div className="whitespace-pre-wrap resize-y max-h-1/4">
          {idea?.description?idea?.description:"-"}
        </div>
      </div>
      <div className="flex flex-col gap-2 justify">
        <Title>Benefit</Title>
        <div className="whitespace-pre-wrap resize-y max-h-1/4">
          {idea?.benefit?idea?.description:"-"}
        </div>
      </div>
      {isAdmin && (
        <>
          <Title>Additional Information</Title>
          <div className="flex flex-col gap-2">
            <SubTitle>Progress Update</SubTitle>
            <div className="whitespace-pre-wrap resize-y">
              {idea?.progressUpdate ? idea.progressUpdate : "-"}
            </div>
            <SubTitle>Innovation Metric</SubTitle>
            <div className="whitespace-pre-wrap resize-y">
              {idea?.innovationMetric ? idea.innovationMetric : "-"}
            </div>
            <SubTitle>Key Stakeholders</SubTitle>
            <div className="whitespace-pre-wrap resize-y">
              {idea?.keyStakeholders ? idea.keyStakeholders : "-"}
            </div>
            <SubTitle>Strategy Alignment</SubTitle>
            <div className="whitespace-pre-wrap resize-y">
              {idea?.strategyAlignment ? idea.strategyAlignment : "-"}
            </div>
          </div>
        </>
      )}
    </div>
  );
  const sideBarContent = (
    <>
      <IdeaVoteButtons
        upVotes={
          idea.votes.filter((id) => {
            id.voteStatus > 1;
          }).length
        }
        downVotes={
          idea.votes.filter((id) => {
            id.voteStatus < 1;
          }).length
        }
        ideaScore={0}
        hasUpvoted={
          !!idea.votes.find((id) => {
            id.userId === userId && id.voteStatus > 1;
          })
        }
        hasDownVoted={
          !!idea.votes.find((id) => {
            id.userId === userId && id.voteStatus > 1;
          })
        }
        onUpVote={() => {
          handleVote({
            ideaId: idea.id,
            userId: userId,
            voteStatus: 1,
          } as Vote);
        }}
        onDownVote={() => {
          handleVote({
            ideaId: idea.id,
            userId: userId,
            voteStatus: -1,
          } as Vote);
        }}
        showIdeaScore={isAdmin}
      />

    <SideBarElement content={idea?.userId ?? "-"} subtitle="Posted By " />
      <SideBarElement
        content={idea?.createdDate?.toLocaleDateString() ?? "-"}
        subtitle="Posted on"
      />
      <SideBarElement 
        // Todo: this needs to change on backend install.
      content={idea?.towards2050Ids.length ? idea?.towards2050Ids : "-"} subtitle="Toward 2050" />
      <SideBarElement
        // Todo: this needs to change on backend install.
        content={idea?.successPillarIds.length ? idea?.successPillarIds :  "-"}
        subtitle="Success Pillars"
      />
      <SideBarElement
        // Todo: this needs to change on backend install.
        content={idea?.impactIds.length > 0 ? idea?.impactIds : "-"}
        subtitle="Impact"
      />
      <SideBarElement
        content={idea?.ideatorClusterId ? idea?.ideatorClusterId : "-"}
        subtitle="Cluster (Ideator)"
        hidden={!isAdmin}
      />
      <SideBarElement
        content={idea?.stageId ? idea?.stageId : "-"}
        subtitle="Current State"
        hidden={!isAdmin}
      />
      <SideBarElement
        content={idea?.innovationTypeId ? idea?.innovationTypeId : "-"}
        subtitle="Type Of Innovation"
        hidden={!isAdmin}
      />
      <SideBarElement
        content={idea?.assignedClusterId ? idea?.assignedClusterId : "-"}
        subtitle="Cluster (Assigned)"
        hidden={!isAdmin}
      />
      <SideBarElement
        content={idea?.innovationScore ? idea?.innovationScore : "-"}
        subtitle="Innovation Score"
        hidden={!isAdmin}
      />
      <SideBarElement
        content={0}
        subtitle="Generated Score"
        hidden={!isAdmin}
      />
      <SideBarElement
        content={idea?.panelDate?.toLocaleDateString() ?? "TBA"}
        subtitle="Panel Date"
        hidden={!isAdmin}
      />
      <SideBarElement
        // Todo: this needs to change on backend install.
        content={idea?.approval?.userId === "" ? " -" : idea?.approval?.userId}
        subtitle="Approved By"
        hidden={!isAdmin}
      />
      <SideBarElement
        content={idea?.approval?.createdDate.toLocaleDateString() ?? "-"}
        subtitle="Approval Date"
        hidden={!isAdmin}
      />
    </>
  );

  return (
    <ViewIdeaLayout
      sideBarContent={sideBarContent}
      mainColumnContent={mainColumnContent}
      commentCount={commentCount}
      comments={comments}
    />
  );
}
