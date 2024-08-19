import { Title, SubTitle } from "../Typography";
import { SideBarElement } from "./SideBarElement";

//!todo: when types are added swap out for IDEA
export function ViewIdeaContent({ idea, isAdmin }: { idea: any; isAdmin: boolean; }) {
  return {
    mainColumnContent: (
      <div className="flex flex-col gap-5">
        <div className="flex flex-col gap-2">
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
                {idea.strategyAlignment}
              </div>
            </div>
          </>
        )}

      </div>
    ),
    sideBarContent: (
      <>
        <SideBarElement title={idea.assignee} subtitle="Posted By" />
        <SideBarElement title={idea.date} subtitle="Posted on" />
        <SideBarElement title={idea.toward2050} subtitle="Toward 2050" />
        <SideBarElement
          title={idea.successPillars}
          subtitle="Success Pillars" />
        <SideBarElement title={idea.impact} subtitle="Impact" />
        <SideBarElement title={idea.cluster} subtitle="Cluster (Ideator)" />
        <SideBarElement title={idea.stage} subtitle="Current State" />
        <SideBarElement
          title={idea.innovationType}
          subtitle="Type Of Innovation" />
        <SideBarElement
          title={idea.assignedCluster}
          subtitle="Cluster (Assigned)" />
        <SideBarElement
          title={idea.innovationScore}
          subtitle="Innovation Score" />
        <SideBarElement
          title={idea.generatedScore}
          subtitle="Generated Score" />
        <SideBarElement title={idea.panelDate} subtitle="PanelDate" />
        <SideBarElement title={idea.approver} subtitle="Approved By" />
        <SideBarElement title={idea.approvalDate} subtitle="Approval Date" />
      </>
    ),
  };
}
