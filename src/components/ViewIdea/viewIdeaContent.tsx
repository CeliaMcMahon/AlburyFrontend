import { ReactNode } from "react";
import { Title, SubTitle } from "../Typography";
import { SideBarElement } from "./SideBarElement";
import { ViewIdeaLayout } from "./ViewIdeaLayout";
import IconButton from "../IconButton/IconButton";
import {
  LucideTrash,
  PencilIcon,
  PencilLineIcon,
  Trash,
  Trash2,
} from "lucide-react";

//!todo: when types are added swap out for IDEA
export function ViewIdeaContent({
  idea,
  isAdmin,
  buttons,
  comments,
  commentCount,
}: {
  idea: any;
  buttons: ReactNode;
  isAdmin: boolean;
  comments: ReactNode;
  commentCount?: number;
}) {
  const mainColumnContent = (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        {buttons}

        <Title>{idea.title}</Title>
        <div className="whitespace-pre-wrap resize-y max-h-1/4">
          {idea.body}
        </div>
      </div>
      <div className="flex flex-col gap-2 justify">
        <Title>Benefit</Title>
        <div className="whitespace-pre-wrap resize-y max-h-1/4">
          {idea.benefit}
        </div>
      </div>
      {isAdmin && (
        <>
          <Title>Additional Information</Title>
          <div className="flex flex-col gap-2">
            <SubTitle>Progress Update</SubTitle>
            <div className="whitespace-pre-wrap resize-y">
              {idea.ProgressUpdates ?? "-"}
            </div>
            <SubTitle>Innovation Metric</SubTitle>
            <div className="whitespace-pre-wrap resize-y">
              {idea.InnovationMetric ?? "-"}
            </div>
            <SubTitle>Key Stakeholders</SubTitle>
            <div className="whitespace-pre-wrap resize-y">
              {idea.KeyStakeholders ?? "-"}
            </div>
            <SubTitle>Strategy Alignment</SubTitle>
            <div className="whitespace-pre-wrap resize-y">
              {idea.strategyAlignment ?? "-"}
            </div>
          </div>
        </>
      )}
    </div>
  );
  const sideBarContent = (
    <>
      <SideBarElement content={idea.assignee} subtitle="Posted By" />
      <SideBarElement content={idea.date} subtitle="Posted on" />
      <SideBarElement content={idea.toward2050} subtitle="Toward 2050" />
      <SideBarElement
        content={idea.successPillars ?? "-"}
        subtitle="Success Pillars"
      />
      <SideBarElement content={idea.impact ?? "-"} subtitle="Impact" />
      <SideBarElement
        content={idea.cluster ?? "-"}
        subtitle="Cluster (Ideator)"
      />
      <SideBarElement content={idea.stage ?? "-"} subtitle="Current State" />
      <SideBarElement
        content={idea.innovationType ?? "-"}
        subtitle="Type Of Innovation"
      />
      <SideBarElement
        content={idea.assignedCluster ?? "-"}
        subtitle="Cluster (Assigned)"
      />
      <SideBarElement
        content={idea.innovationScore ?? "-"}
        subtitle="Innovation Score"
      />
      <SideBarElement
        content={idea.generatedScore ?? 0}
        subtitle="Generated Score"
      />
      <SideBarElement content={idea.panelDate ?? "-"} subtitle="Panel Date" />
      <SideBarElement content={idea.approver ?? "-"} subtitle="Approved By" />
      <SideBarElement
        content={idea.approvalDate ?? "-"}
        subtitle="Approval Date"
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
