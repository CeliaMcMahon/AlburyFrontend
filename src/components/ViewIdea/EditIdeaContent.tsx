import { Title, SubTitle } from "../Typography";
import { SideBarElement } from "./SideBarElement";

//!todo: when types are added swap out for IDEA
export function EditIdeaContent({ idea, isAdmin, onInputChange }: { idea: any; isAdmin: boolean; onInputChange: (field: string, value: any) => void; }) {
  return {
    mainColumnContent: (
      <div className="flex flex-col gap-5">
        <div className="flex flex-col gap-2">
          <Title>
            <input
              type="text"
              value={idea.title}
              onChange={(e) => onInputChange('title', e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-sm focus:border-blue-500 focus:outline-none"
            />
          </Title>
          <textarea
            value={idea.body}
            onChange={(e) => onInputChange('body', e.target.value)}
            className="w-full p-2 border border-gray-300 rounded-sm focus:border-blue-500 focus:outline-none resize-y min-h-[100px]"
          />
        </div>
        <div className="flex flex-col gap-2 justify">
          <Title>Benefit</Title>
          <textarea
            value={idea.benefit}
            onChange={(e) => onInputChange('benefit', e.target.value)}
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
                onChange={(e) => onInputChange('ProgressUpdates', e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-sm focus:border-blue-500 focus:outline-none resize-y min-h-[100px]"
              />
              <SubTitle>Innovation Metric</SubTitle>
              <textarea
                value={idea.InnovationMetric ?? ""}
                onChange={(e) => onInputChange('InnovationMetric', e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-sm focus:border-blue-500 focus:outline-none resize-y min-h-[100px]"
              />
              <SubTitle>Key Stakeholders</SubTitle>
              <textarea
                value={idea.KeyStakeholders ?? ""}
                onChange={(e) => onInputChange('KeyStakeholders', e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-sm focus:border-blue-500 focus:outline-none resize-y min-h-[100px]"
              />
              <SubTitle>Strategy Alignment</SubTitle>
              <textarea
                value={idea.strategyAlignment ?? ""}
                onChange={(e) => onInputChange('strategyAlignment', e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-sm focus:border-blue-500 focus:outline-none resize-y min-h-[100px]"
              />
            </div>
          </>
        )}
      </div>
    ),
    sideBarContent: (
      <>
        <SideBarElement
          title={<input type="text" value={idea.assignee} onChange={(e) => onInputChange('assignee', e.target.value)} className="w-full p-2 border border-gray-300 rounded-sm focus:border-blue-500 focus:outline-none" />}
          subtitle="Posted By"
        />
        <SideBarElement
          title={<input type="text" value={idea.date} onChange={(e) => onInputChange('date', e.target.value)} className="w-full p-2 border border-gray-300 rounded-sm focus:border-blue-500 focus:outline-none" />}
          subtitle="Posted on"
        />
        <SideBarElement
          title={<input type="text" value={idea.toward2050} onChange={(e) => onInputChange('toward2050', e.target.value)} className="w-full p-2 border border-gray-300 rounded-sm focus:border-blue-500 focus:outline-none" />}
          subtitle="Toward 2050"
        />
        <SideBarElement
          title={<input type="text" value={idea.successPillars} onChange={(e) => onInputChange('successPillars', e.target.value)} className="w-full p-2 border border-gray-300 rounded-sm focus:border-blue-500 focus:outline-none" />}
          subtitle="Success Pillars"
        />
        <SideBarElement
          title={<input type="text" value={idea.impact} onChange={(e) => onInputChange('impact', e.target.value)} className="w-full p-2 border border-gray-300 rounded-sm focus:border-blue-500 focus:outline-none" />}
          subtitle="Impact"
        />
        <SideBarElement
          title={<input type="text" value={idea.cluster} onChange={(e) => onInputChange('cluster', e.target.value)} className="w-full p-2 border border-gray-300 rounded-sm focus:border-blue-500 focus:outline-none" />}
          subtitle="Cluster (Ideator)"
        />
        <SideBarElement
          title={<input type="text" value={idea.stage} onChange={(e) => onInputChange('stage', e.target.value)} className="w-full p-2 border border-gray-300 rounded-sm focus:border-blue-500 focus:outline-none" />}
          subtitle="Current State"
        />
        <SideBarElement
          title={<input type="text" value={idea.innovationType} onChange={(e) => onInputChange('innovationType', e.target.value)} className="w-full p-2 border border-gray-300 rounded-sm focus:border-blue-500 focus:outline-none" />}
          subtitle="Type Of Innovation"
        />
        <SideBarElement
          title={<input type="text" value={idea.assignedCluster} onChange={(e) => onInputChange('assignedCluster', e.target.value)} className="w-full p-2 border border-gray-300 rounded-sm focus:border-blue-500 focus:outline-none" />}
          subtitle="Cluster (Assigned)"
        />
        <SideBarElement
          title={<input type="text" value={idea.innovationScore} onChange={(e) => onInputChange('innovationScore', e.target.value)} className="w-full p-2 border border-gray-300 rounded-sm focus:border-blue-500 focus:outline-none" />}
          subtitle="Innovation Score"
        />
        <SideBarElement
          title={<input type="text" value={idea.generatedScore} onChange={(e) => onInputChange('generatedScore', e.target.value)} className="w-full p-2 border border-gray-300 rounded-sm focus:border-blue-500 focus:outline-none" />}
          subtitle="Generated Score"
        />
        <SideBarElement
          title={<input type="text" value={idea.panelDate} onChange={(e) => onInputChange('panelDate', e.target.value)} className="w-full p-2 border border-gray-300 rounded-sm focus:border-blue-500 focus:outline-none" />}
          subtitle="Panel Date"
        />
        <SideBarElement
          title={<input type="text" value={idea.approver} onChange={(e) => onInputChange('approver', e.target.value)} className="w-full p-2 border border-gray-300 rounded-sm focus:border-blue-500 focus:outline-none" />}
          subtitle="Approved By"
        />
        <SideBarElement
          title={<input type="text" value={idea.approvalDate} onChange={(e) => onInputChange('approvalDate', e.target.value)} className="w-full p-2 border border-gray-300 rounded-sm focus:border-blue-500 focus:outline-none" />}
          subtitle="Approval Date"
        />
      </>
    ),
  };
}
