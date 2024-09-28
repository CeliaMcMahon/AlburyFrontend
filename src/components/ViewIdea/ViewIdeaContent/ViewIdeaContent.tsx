import { ReactNode } from "react";
import { Title, SubTitle } from "../../Typography";
import { SideBarElement } from "../SideBarElement/SideBarElement";
import { ViewIdeaLayout } from "../ViewIdeaLayout/ViewIdeaLayout";
import IdeaVoteButtons from "../../IdeaHeader/IdeaVoteButtons/IdeaVoteButtons";
import {
  Cluster,
  Idea,
  InnovationType,
  Stage,
  SuccessPillar,
  Toward2050,
  Vote,
} from "../../../types";
import { useToward2050 } from "../../../hooks/Toward2050s/useToward2050s";
import { useSuccessPillar } from "../../../hooks/SuccessPillars/useSuccessPillars";
import { useImpact } from "../../../hooks/Impacts/useImpacts";
import { CapitaliseFirstLetter, idToString } from "../../../utils/StringUtils";
import { useCluster } from "../../../hooks/Clusters/useClusters";
import { useStage } from "../../../hooks/Stages/useStages";
import { useInnovationType } from "../../../hooks/InnovationType/useInnovationTypes";
import useUsername from "../../../hooks/Auth/useUsername";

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
  // Options for the Themes multi-select dropdown
  const { toward2050s } = useToward2050();

  // Options for the Success Pillars multi-select dropdown
  const { successPillars } = useSuccessPillar();

  // Options for the Impacts multi-select dropdown
  const { impacts } = useImpact();

  const { clusters } = useCluster();

  const { stages } = useStage();

  const {username: approvalUsername, isLoading: approvalUsernameLoading} = useUsername(idea.approval?.userId ?? "");
  const {username: postedUsername, isLoading: postedUsernameLoading} = useUsername(idea.userId ?? "");

  const { innovationTypes } = useInnovationType();
  const mainColumnContent = (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        {buttons}
        <Title>{CapitaliseFirstLetter(idea?.name)}</Title>
        <div className="whitespace-pre-wrap resize-y max-h-1/4">
          {idea?.description ? idea?.description : "-"}
        </div>
      </div>
      <div className="flex flex-col gap-2 justify">
        <Title>Benefit</Title>
        <div className="whitespace-pre-wrap resize-y max-h-1/4">
          {idea?.benefit ? idea?.benefit : "-"}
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
        upVotes={idea?.votes?.filter((id) => id?.voteStatus > 0).length ?? 0}
        downVotes={idea?.votes?.filter((id) => id?.voteStatus < 0).length ?? 0}
        readonlyButtons={false}
        ideaScore={idea?.innovationScore}
        hasUpvoted={
          !!idea?.votes?.find(
            (id) => id?.userId === userId && id?.voteStatus > 0
          )
        }
        hasDownVoted={
          !!idea?.votes?.find(
            (id) => id?.userId === userId && id?.voteStatus < 0
          )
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

      <SideBarElement content={postedUsernameLoading ? "-" : postedUsername} subtitle="Posted By " />
      <SideBarElement
        content={new Date(idea?.createdDate)?.toLocaleDateString() ?? "-"}
        subtitle="Posted on"
      />
      <SideBarElement
        content={
          idea?.towards2050Ids?.length
            ? idea?.towards2050Ids
                .map((towards) => {
                  return idToString<Toward2050>(towards, toward2050s ?? [])
                    ?.name;
                })
                .join("\r\n")
            : "-"
        }
        subtitle="Toward 2050"
      />
      <SideBarElement
        content={
          idea?.successPillarIds?.length
            ? idea?.successPillarIds
                .map((pillars) => {
                  return idToString<SuccessPillar>(
                    pillars,
                    successPillars ?? []
                  )?.name;
                })
                .join("\r\n")
            : "-"
        }
        subtitle="Success Pillars"
      />

      <SideBarElement
        content={
          idea?.impactIds?.length > 0
            ? idea?.impactIds
                .map((impact) => {
                  return idToString<SuccessPillar>(impact, impacts ?? [])?.name;
                })
                .join("\r\n")
            : "-"
        }
        subtitle="Impact"
      />

      <SideBarElement
        content={
          idea?.ideatorClusterId
            ? idToString<Cluster>(idea?.ideatorClusterId, clusters ?? [])?.name
            : "-"
        }
        subtitle="Cluster (Ideator)"
        hidden={!isAdmin}
      />
      <SideBarElement
        content={
          idea?.stageId
            ? idToString<Stage>(idea?.stageId, stages ?? [])?.name
            : "-"
        }
        subtitle="Current Stage"
        hidden={!isAdmin}
      />
      <SideBarElement
        content={
          idea?.innovationTypeId
            ? idToString<InnovationType>(
                idea?.innovationTypeId,
                innovationTypes ?? []
              )?.name
            : "-"
        }
        subtitle="Type Of Innovation"
        hidden={!isAdmin}
      />
      <SideBarElement
        content={
          idea?.assignedClusterId
            ? idToString<Cluster>(idea?.assignedClusterId, clusters ?? [])?.name
            : "-"
        }
        subtitle="Cluster (Assigned)"
        hidden={!isAdmin}
      />
      <SideBarElement
        content={idea?.innovationScore ? idea?.innovationScore : "-"}
        subtitle="Innovation Score"
        hidden={!isAdmin}
      />
      <SideBarElement
        content={
          +idea.innovationScore + //
          // sum of all votes
          (idea?.votes?.reduce((acc, curr) => {
            return acc + curr.voteStatus;
          }, 0) ?? 0)
        }
        subtitle="Generated Score"
        hidden={!isAdmin}
      />
      <SideBarElement
        content={
          idea?.panelDate
            ? new Date(idea?.panelDate).toLocaleDateString() ?? "TBA"
            : "TBA"
        }
        subtitle="Panel Date"
        hidden={!isAdmin}
      />
      <SideBarElement
        content={idea.approval?.userId ? (approvalUsernameLoading ? "-" : approvalUsername) : "-"}
        subtitle="Approved By"
        hidden={!isAdmin}
      />
      <SideBarElement
        content={
          idea?.approval?.approvalDate
            ? new Date(idea?.approval?.approvalDate).toLocaleDateString()
            : "-"
        }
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
