import { ReactNode } from "react";
import { Title, SubTitle } from "../../Typography";
import { SideBarElement } from "../SideBarElement/SideBarElement";
import { ViewIdeaLayout } from "../ViewIdeaLayout/ViewIdeaLayout";
import { Idea } from "../IdeaPreview";
import IdeaVoteButtons from "../../IdeaHeader/IdeaVoteButtons/IdeaVoteButtons";

//!todo: when types are added swap out for IDEA
export function ViewIdeaContent({
  idea,
  isAdmin,
  buttons,
  comments,
  commentCount,
}: {
  idea: Idea;
  buttons: ReactNode;
  isAdmin: boolean;
  comments: ReactNode;
  commentCount?: number;
}) {
  const mainColumnContent = (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        {buttons}

        <Title>{idea?.name}</Title>
        <div className="whitespace-pre-wrap resize-y max-h-1/4">
          {idea?.description}
        </div>
      </div>
      <div className="flex flex-col gap-2 justify">
        <Title>Benefit</Title>
        <div className="whitespace-pre-wrap resize-y max-h-1/4">
          {idea?.benefit}
        </div>
      </div>
      {isAdmin && (
        <>
          <Title>Additional Information</Title>
          <div className="flex flex-col gap-2">
            <SubTitle>Progress Update</SubTitle>
            <div className="whitespace-pre-wrap resize-y">
              {idea?.progressUpdate ?? "-"}
            </div>
            <SubTitle>Innovation Metric</SubTitle>
            <div className="whitespace-pre-wrap resize-y">
              {idea?.innovationMetric ?? "-"}
            </div>
            <SubTitle>Key Stakeholders</SubTitle>
            <div className="whitespace-pre-wrap resize-y">
              {idea?.keyStakeholders ?? "-"}
            </div>
            <SubTitle>Strategy Alignment</SubTitle>
            <div className="whitespace-pre-wrap resize-y">
              {idea?.strategyAlignment ?? "-"}
            </div>
          </div>
        </>
      )}
    </div>
  );
  const sideBarContent = (

    <>
      <IdeaVoteButtons upVotes={12} downVotes={10} ideaScore={0} hasUpvoted={false} hasDownVoted={true}  onUpVote={()=>{}} onDownVote={()=>{}} showIdeaScore={isAdmin}/>

      <SideBarElement content={idea?.userId ?? "-"} subtitle="Posted By " />
      <SideBarElement
        content={idea?.createdDate?.toISOString().slice(0, 10)}
        subtitle="Posted on"
      />
      <SideBarElement content={idea?.towards2050Ids} subtitle="Toward 2050" />
      <SideBarElement
        content={idea?.successPillarIds ?? "-"}
        subtitle="Success Pillars"
      />
      <SideBarElement content={idea?.impactIds ?? "-"} subtitle="Impact" />
      <SideBarElement
        content={idea?.ideatorClusterId ?? "-"}
        subtitle="Cluster (Ideator)"
        hidden={!isAdmin} 
      />
      <SideBarElement content={idea?.stageId ?? "-"} subtitle="Current State" hidden={!isAdmin} />
      <SideBarElement      
        content={idea?.innovationTypeId ?? "-"}
        subtitle="Type Of Innovation"
        hidden={!isAdmin}
      />
      <SideBarElement
        content={idea?.assignedClusterId ?? "-"}
        subtitle="Cluster (Assigned)"
        hidden={!isAdmin}
      />
      <SideBarElement
        content={idea?.innovationScore ?? "-"}
        subtitle="Innovation Score"
        hidden={!isAdmin}
      />
      <SideBarElement content={0} subtitle="Generated Score"  hidden={!isAdmin}  />
      <SideBarElement
        content={idea?.panelDate?.toISOString().slice(0, 10) ?? "-"}
        subtitle="Panel Date"
        hidden={!isAdmin}
      />
      <SideBarElement
        content={idea?.approval?.userId ?? "-"}
        subtitle="Approved By"
        hidden={!isAdmin}
      />
      <SideBarElement
        content={idea?.approval?.userId ?? "-"}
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
