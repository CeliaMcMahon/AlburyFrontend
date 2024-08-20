import { ReactNode } from "react";
import { Title, SubTitle } from "../Typography";
import { SideBarElement } from "./SideBarElement";
import { ViewIdeaLayout } from "./ViewIdeaLayout";

//!todo: when types are added swap out for IDEA
export function EditIdeaContent({
  idea,
  isAdmin,
  buttons,
  onInputChange,
  comments,
  commentCount,
}: {
  idea: any;
  isAdmin: boolean;
  buttons: ReactNode;
  onInputChange: (field: string, value: any) => void;
  comments?: ReactNode;
  commentCount?: number;
}) {
  const mainColumnContent = (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        {buttons}
        <Title>
          <input
            type="text"
            value={idea.title}
            onChange={(e) => onInputChange("title", e.target.value)}
            className="w-full p-2 border border-gray-300 rounded-sm focus:border-blue-500 focus:outline-none"
          />
        </Title>
        <textarea
          value={idea.body}
          onChange={(e) => onInputChange("body", e.target.value)}
          className="w-full p-2 border border-gray-300 rounded-sm focus:border-blue-500 focus:outline-none resize-y min-h-[100px]"
        />
      </div>
      <div className="flex flex-col gap-2 justify">
        <Title>Benefit</Title>
        <textarea
          value={idea.benefit}
          onChange={(e) => onInputChange("benefit", e.target.value)}
          className="w-full p-4 border border-gray-300 rounded-sm focus:border-blue-500 focus:outline-none resize-y min-h-[250px]"
        />
      </div>
      {isAdmin && (
        <>
          <Title>Additional Information</Title>
          <div className="flex flex-col gap-2">
            <SubTitle>Progress Update</SubTitle>
            <textarea
              value={idea.ProgressUpdates ?? ""}
              onChange={(e) => onInputChange("ProgressUpdates", e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-sm focus:border-blue-500 focus:outline-none resize-y min-h-[100px]"
            />
            <SubTitle>Innovation Metric</SubTitle>
            <textarea
              value={idea.InnovationMetric ?? ""}
              onChange={(e) =>
                onInputChange("InnovationMetric", e.target.value)
              }
              className="w-full p-2 border border-gray-300 rounded-sm focus:border-blue-500 focus:outline-none resize-y min-h-[100px]"
            />
            <SubTitle>Key Stakeholders</SubTitle>
            <textarea
              value={idea.KeyStakeholders ?? ""}
              onChange={(e) => onInputChange("KeyStakeholders", e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-sm focus:border-blue-500 focus:outline-none resize-y min-h-[100px]"
            />
            <SubTitle>Strategy Alignment</SubTitle>
            <textarea
              value={idea.strategyAlignment ?? ""}
              onChange={(e) =>
                onInputChange("strategyAlignment", e.target.value)
              }
              className="w-full p-2 border border-gray-300 rounded-sm focus:border-blue-500 focus:outline-none resize-y min-h-[100px]"
            />
          </div>
        </>
      )}
    </div>
  );
  const sideBarContent = (
    <>
      <SideBarElement content={idea.assignee ?? "-"} subtitle="Posted By" />
      <SideBarElement content={idea.date} subtitle="Posted on" />
      <SideBarElement
        content={
          <input
            type="text"
            value={idea.toward2050}
            onChange={(e) => onInputChange("toward2050", e.target.value)}
            className="w-full p-2 border border-gray-300 rounded-sm focus:border-blue-500 focus:outline-none"
          />
        }
        subtitle="Toward 2050"
      />
      <SideBarElement
        content={
          <input
            type="text"
            value={idea.successPillars}
            onChange={(e) => onInputChange("successPillars", e.target.value)}
            className="w-full p-2 border border-gray-300 rounded-sm focus:border-blue-500 focus:outline-none"
          />
        }
        subtitle="Success Pillars"
      />
      <SideBarElement
        content={
          <input
            type="text"
            value={idea.impact}
            onChange={(e) => onInputChange("impact", e.target.value)}
            className="w-full p-2 border border-gray-300 rounded-sm focus:border-blue-500 focus:outline-none"
          />
        }
        subtitle="Impact"
      />
      <SideBarElement
        content={
          <input
            type="text"
            value={idea.cluster}
            onChange={(e) => onInputChange("cluster", e.target.value)}
            className="w-full p-2 border border-gray-300 rounded-sm focus:border-blue-500 focus:outline-none"
          />
        }
        subtitle="Cluster (Ideator)"
      />
      <SideBarElement
        content={
          <input
            type="text"
            value={idea.stage}
            onChange={(e) => onInputChange("stage", e.target.value)}
            className="w-full p-2 border border-gray-300 rounded-sm focus:border-blue-500 focus:outline-none"
          />
        }
        subtitle="Current State"
      />
      <SideBarElement
        content={
          <input
            type="text"
            value={idea.innovationType}
            onChange={(e) => onInputChange("innovationType", e.target.value)}
            className="w-full p-2 border border-gray-300 rounded-sm focus:border-blue-500 focus:outline-none"
          />
        }
        subtitle="Type Of Innovation"
      />
      <SideBarElement
        content={
          <input
            type="text"
            value={idea.assignedCluster}
            onChange={(e) => onInputChange("assignedCluster", e.target.value)}
            className="w-full p-2 border border-gray-300 rounded-sm focus:border-blue-500 focus:outline-none"
          />
        }
        subtitle="Cluster (Assigned)"
      />
      <SideBarElement
        content={
          <input
            type="text"
            value={idea.innovationScore}
            onChange={(e) => onInputChange("innovationScore", e.target.value)}
            className="w-full p-2 border border-gray-300 rounded-sm focus:border-blue-500 focus:outline-none"
          />
        }
        subtitle="Innovation Score"
      />
      <SideBarElement
        content={idea.generatedScore ?? 0}
        subtitle="Generated Score"
      />
      <SideBarElement
        content={
          <input
            type="text"
            value={idea.panelDate}
            onChange={(e) => onInputChange("panelDate", e.target.value)}
            className="w-full p-2 border border-gray-300 rounded-sm focus:border-blue-500 focus:outline-none"
          />
        }
        subtitle="Panel Date"
      />
      <SideBarElement content={idea.approvalBy ?? "-"} subtitle="Approved By" />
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
      comments={comments}
      commentCount={commentCount}
    />
  );
}
