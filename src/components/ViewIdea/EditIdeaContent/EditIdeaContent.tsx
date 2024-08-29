import { ReactNode } from "react";
import { Title, SubTitle } from "../../Typography";
import { SideBarElement } from "../SideBarElement/SideBarElement";
import { ViewIdeaLayout } from "../ViewIdeaLayout/ViewIdeaLayout";
import { Idea } from "../IdeaPreview";

//!todo: when types are added swap out for IDEA
export function EditIdeaContent({
  idea,
  isAdmin,
  buttons,
  onInputChange,
  comments,
  commentCount,
}: {
  idea: Idea;
  isAdmin: boolean;
  buttons: ReactNode;
  onInputChange: (field: string, value: Idea[keyof Idea]) => void;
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
            value={idea.name}
            onChange={(e) => onInputChange("title", e.target.value)}
            className="w-full p-2 border border-gray-300 rounded-sm focus:border-blue-500 focus:outline-none"
          />
        </Title>
        <textarea
          value={idea.description}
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
              value={idea.progressUpdate ?? ""}
              onChange={(e) => onInputChange("ProgressUpdates", e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-sm focus:border-blue-500 focus:outline-none resize-y min-h-[100px]"
            />
            <SubTitle>Innovation Metric</SubTitle>
            <textarea
              value={idea.innovationMetric ?? ""}
              onChange={(e) =>
                onInputChange("InnovationMetric", e.target.value)
              }
              className="w-full p-2 border border-gray-300 rounded-sm focus:border-blue-500 focus:outline-none resize-y min-h-[100px]"
            />
            <SubTitle>Key Stakeholders</SubTitle>
            <textarea
              value={idea.keyStakeholders ?? ""}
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
      <SideBarElement content={idea.userId ?? "-"} subtitle="Posted By" />
      <SideBarElement
        content={idea.createdDate.toISOString().slice(0, 10)}
        subtitle="Posted on"
      />
      <SideBarElement
        content={
          <select
            value={idea.towards2050Ids}
            onChange={(e) => onInputChange("towards2050Ids", e.target.value)}
            className="w-full p-2 border border-gray-300 rounded-sm focus:border-blue-500 focus:outline-none"
          >
            <option value="">Select Toward 2050</option>
          </select>
        }
        subtitle="Toward 2050"
      />
      <SideBarElement
        content={
          <select
            value={idea.successPillarIds}
            onChange={(e) => onInputChange("successPillarIds", e.target.value)}
            className="w-full p-2 border border-gray-300 rounded-sm focus:border-blue-500 focus:outline-none"
          >
            <option value="">Select Success Pillars</option>
          </select>
        }
        subtitle="Success Pillars"
      />
      <SideBarElement
        content={
          <select
            value={idea.impactIds}
            onChange={(e) => onInputChange("impactIds", e.target.value)}
            className="w-full p-2 border border-gray-300 rounded-sm focus:border-blue-500 focus:outline-none"
          >
            <option value="">Select Impact</option>
          </select>
        }
        subtitle="Impact"
      />
      <SideBarElement
        content={
          <select
            value={idea.ideatorClusterId}
            onChange={(e) => onInputChange("ideatorClusterId", e.target.value)}
            className="w-full p-2 border border-gray-300 rounded-sm focus:border-blue-500 focus:outline-none"
          >
            <option value="">Select Cluster (Ideator)</option>
          </select>
        }
        subtitle="Cluster (Ideator)"
      />
      <SideBarElement
        content={
          <select
            value={idea.stageId}
            onChange={(e) => onInputChange("stageId", e.target.value)}
            className="w-full p-2 border border-gray-300 rounded-sm focus:border-blue-500 focus:outline-none"
          >
            <option value="">Select Current State</option>
          </select>
        }
        subtitle="Current State"
      />
      <SideBarElement
        content={
          <select
            value={idea.innovationMetric}
            onChange={(e) => onInputChange("innovationMetric", e.target.value)}
            className="w-full p-2 border border-gray-300 rounded-sm focus:border-blue-500 focus:outline-none"
          >
            <option value="">Select Type Of Innovation</option>
          </select>
        }
        subtitle="Type Of Innovation"
      />
      <SideBarElement
        content={
          <select
            value={idea.assignedClusterId}
            onChange={(e) => onInputChange("assignedClusterId", e.target.value)}
            className="w-full p-2 border border-gray-300 rounded-sm focus:border-blue-500 focus:outline-none"
          >
            <option value="">Select Cluster (Assigned)</option>
          </select>
        }
        subtitle="Cluster (Assigned)"
      />
      <SideBarElement
        content={
          <select
            value={idea.innovationScore}
            onChange={(e) => onInputChange("innovationScore", e.target.value)}
            className="w-full p-2 border border-gray-300 rounded-sm focus:border-blue-500 focus:outline-none"
          >
            <option value="">Select Innovation Score</option>
          </select>
        }
        subtitle="Innovation Score"
      />
      <SideBarElement content={0} subtitle="Generated Score" />
      <SideBarElement
        content={
          <input
            type="date"
            min={new Date().toISOString().slice(0, 10)}
            value={idea.panelDate?.toISOString().slice(0, 10)}
            onChange={(e) =>
              onInputChange("panelDate", new Date(e.target.value))
            }
            className="w-full p-2 border border-gray-300 rounded-sm focus:border-blue-500 focus:outline-none"
          />
        }
        subtitle="Panel Date"
      />
      <SideBarElement
        content={idea.approval.userId ?? "-"}
        subtitle="Approved By"
      />
      <SideBarElement
        content={idea.approval.id ?? "-"}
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
