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
      <SideBarInput
        name="userId"
        subtitle="Posted By"
        type="text"
        content={idea.userId ?? "-"}
        onChange={onInputChange}
        isEditable={false}
      />
      <SideBarInput
        name="createdDate"
        subtitle="Posted on"
        type="date"
        content={idea.createdDate}
        onChange={onInputChange}
        isEditable={false}
      />
      <SideBarInput
        name="towards2050Ids"
        subtitle="Toward 2050"
        type="select"
        content={idea.towards2050Ids}
        onChange={onInputChange}
        options={[{ value: "", label: "Select Toward 2050" }]}
      />
      <SideBarInput
        name="successPillarIds"
        subtitle="Success Pillars"
        type="select"
        content={idea.successPillarIds}
        onChange={onInputChange}
        options={[{ value: "", label: "Select Success Pillars" }]}
      />
      <SideBarInput
        name="impactIds"
        subtitle="Impact"
        type="select"
        content={idea.impactIds}
        onChange={onInputChange}
        options={[{ value: "", label: "Select Impact" }]}
      />
      <SideBarInput
        name="ideatorClusterId"
        subtitle="Cluster (Ideator)"
        type="select"
        content={idea.ideatorClusterId}
        onChange={onInputChange}
        options={[{ value: "", label: "Select Cluster (Ideator)" }]}
      />
      <SideBarInput
        name="stageId"
        subtitle="Current State"
        type="select"
        content={idea.stageId}
        onChange={onInputChange}
        options={[{ value: "", label: "Select Current State" }]}
      />
      <SideBarInput
        name="innovationMetric"
        subtitle="Type Of Innovation"
        type="checkboxSelect"
        content={idea.innovationMetric}
        onChange={onInputChange}
        options={[{ value: "", label: "Select Type Of Innovation" }]}
      />
      <SideBarInput
        name="assignedClusterId"
        subtitle="Cluster (Assigned)"
        type="checkboxSelect"
        content={idea.assignedClusterId}
        onChange={onInputChange}
        options={[{ value: "", label: "Select Cluster (Assigned)" }]}
      />
      <SideBarInput
        name="innovationScore"
        subtitle="Innovation Score"
        type="text"
        content={idea.innovationScore}
        onChange={onInputChange}
        options={[{ value: "", label: "Select Innovation Score" }]}
      />
      <SideBarInput
        name="generatedScore"
        subtitle="Generated Score"
        type="text"
        content={idea.innovationScore.toString()}
        onChange={onInputChange}
        isEditable={false}
      />
      <SideBarInput
        name="panelDate"
        subtitle="Panel Date"
        type="date"
        content={idea.panelDate}
        onChange={onInputChange}
      />
      <SideBarInput
        name="approvalUserId"
        subtitle="Approved By"
        type="text"
        content={idea.approval.userId ?? "-"}
        onChange={onInputChange}
        isEditable={false}
      />
      <SideBarInput
        name="approvalDate"
        subtitle="Approval Date"
        type="date"
        content={idea.approval.id ? new Date(idea.approval.id) : undefined}
        onChange={onInputChange}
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
