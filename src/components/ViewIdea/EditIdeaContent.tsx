import { ReactNode } from "react";
import { Title, SubTitle } from "../Typography";
import { SideBarInput } from "./SideBarInput/SideBarInput"; // Import the new component
import { ViewIdeaLayout } from "./ViewIdeaLayout";
import { Idea } from "./ViewIdea";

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
      <SideBarInput
        subtitle="Posted By"
        type="text"
        content={idea.userId ?? "-"}
        onChange={(value) => onInputChange("userId", value)}
        isEditable={false}
      />
      <SideBarInput
        subtitle="Posted on"
        type="date"
        content={idea.createdDate?.toISOString().slice(0, 10) ?? "-"}
        onChange={(value) => onInputChange("createdDate", value)}
        isEditable={false}
      />
      <SideBarInput
        subtitle="Toward 2050"
        type="checkboxSelect"
        content={idea.towards2050Ids}
        onChange={(value) => onInputChange("towards2050Ids", value)}
        options={[{ value: "", label: "Select Toward 2050" }]}
      />
      <SideBarInput
        subtitle="Success Pillars"
        type="checkboxSelect"
        content={idea.successPillarIds}
        onChange={(value) => onInputChange("successPillarIds", value)}
        options={[{ value: "", label: "Select Success Pillars" }]}
      />
      <SideBarInput
        subtitle="Impact"
        type="checkboxSelect"
        content={idea.impactIds}
        onChange={(value) => onInputChange("impactIds", value)}
        options={[{ value: "", label: "Select Impact" }]}
      />
      <SideBarInput
        subtitle="Cluster (Ideator)"
        type="select"
        content={idea.ideatorClusterId}
        onChange={(value) => onInputChange("ideatorClusterId", value)}
        options={[{ value: "", label: "Select Cluster (Ideator)" }]}
      />
      <SideBarInput
        subtitle="Current State"
        type="select"
        content={idea.stageId}
        onChange={(value) => onInputChange("stageId", value)}
        options={[{ value: "", label: "Select Current State" }]}
      />
      <SideBarInput
        subtitle="Type Of Innovation"
        type="select"
        content={idea.innovationMetric}
        onChange={(value) => onInputChange("innovationMetric", value)}
        options={[{ value: "", label: "Select Type Of Innovation" }]}
      />
      <SideBarInput
        subtitle="Cluster (Assigned)"
        type="select"
        content={idea.assignedClusterId}
        onChange={(value) => onInputChange("assignedClusterId", value)}
        options={[{ value: "", label: "Select Cluster (Assigned)" }]}
      />
      <SideBarInput
        subtitle="Innovation Score"
        type="select"
        content={idea.innovationScore}
        onChange={(value) => onInputChange("innovationScore", value)}
        options={[{ value: "", label: "Select Innovation Score" }]}
      />
      <SideBarInput
        subtitle="Generated Score"
        type="text"
        content={idea.innovationScore.toString()}
        onChange={(value) => onInputChange("innovationScore", value)}
        isEditable={false}
      />
      <SideBarInput
        subtitle="Panel Date"
        type="date"
        content={idea.panelDate?.toISOString().slice(0, 10) ?? "-"}
        onChange={(value) => onInputChange("panelDate", value)}
      />
      <SideBarInput
        subtitle="Approved By"
        type="text"
        content={idea.approval.userId ?? "-"}
        onChange={(value) => onInputChange("approvalUserId", value)}
        isEditable={false}
      />
      <SideBarInput
        subtitle="Approval Date"
        type="date"
        content={idea.approval.id ?? "-"}
        onChange={(value) => onInputChange("approvalDate", value)}
        isEditable={false}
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