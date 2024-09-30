import { ReactNode, useCallback, useEffect, useState } from "react";
import { Title, SubTitle } from "../../Typography";
import { SideBarInput } from "../SideBarInput/SideBarInput";
import { ViewIdeaLayout } from "../ViewIdeaLayout/ViewIdeaLayout";
import IdeaVoteButtons from "../../IdeaHeader/IdeaVoteButtons/IdeaVoteButtons";
import { Idea, Vote } from "../../../types";
import { useToward2050 } from "../../../hooks/Toward2050s/useToward2050s";
import { useSuccessPillar } from "../../../hooks/SuccessPillars/useSuccessPillars";
import { useImpact } from "../../../hooks/Impacts/useImpacts";
import { useCluster } from "../../../hooks/Clusters/useClusters";
import { useStage } from "../../../hooks/Stages/useStages";
import { useInnovationType } from "../../../hooks/InnovationType/useInnovationTypes";
import { CapitaliseFirstLetter } from "../../../utils/StringUtils";
import useUsername from "../../../hooks/Auth/useUsername";

export function EditIdeaContent({
  idea,
  isAdmin,
  buttons,
  onInputChange,
  comments,
  commentCount,
  userId,
  handleVote,
  validateFields,
}: {
  idea: Idea;
  isAdmin: boolean;
  buttons: ReactNode;
  onInputChange: (field: keyof Idea, value: Idea[keyof Idea]) => void;
  userId: string;
  handleVote: (vote: Vote) => void;
  comments?: ReactNode;
  commentCount?: number;
  validateFields: (isValid: boolean) => void;
}) {
  const { toward2050s } = useToward2050();
  const { successPillars } = useSuccessPillar();
  const { impacts } = useImpact();
  const { clusters } = useCluster();
  const { stages } = useStage();
  const { innovationTypes } = useInnovationType();
  const { username: approvalUsername, isLoading: approvalUsernameLoading } =
    useUsername(idea.approval?.userId ?? "");
  const { username: postedUsername, isLoading: postedUsernameLoading } =
    useUsername(idea.userId ?? "");

  // State to track validation errors for required fields
  const [errors, setErrors] = useState({
    toward2050: false,
    successPillars: false,
    impact: false,
    name: false,
    benefit: false,
  });

  // Function to validate required fields
  const validateForm = useCallback(() => {
    const newErrors = {
      toward2050: idea.towards2050Ids?.length === 0,
      successPillars: idea.successPillarIds?.length === 0,
      impact: idea.impactIds?.length === 0,
      name: !idea.name || idea.name.trim() === "",
      benefit: !idea.benefit || idea.benefit.trim() === "",
    };

    setErrors(newErrors);
    validateFields(Object.values(newErrors).every((error) => !error));
  }, [idea, validateFields]);

  // Validate on form save or approve actions
  useEffect(() => {
    validateForm();
  }, [idea, validateForm]);

  const mainColumnContent = (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        {buttons}
        <Title>
          <input
            type="text"
            value={CapitaliseFirstLetter(idea.name)}
            onChange={(e) => onInputChange("name", e.target.value)}
            placeholder="Write your answer..."
            className="w-full p-2 border border-gray-300 rounded-sm focus:border-blue-500 focus:outline-none"
          />
        </Title>
        {errors.name && (
          <p className="text-sm text-red-500 mt-[-6px]">
            This field is required.
          </p>
        )}
        <textarea
          value={idea.description}
          onChange={(e) => onInputChange("description", e.target.value)}
          placeholder="Write your answer..."
          className="w-full p-2 border border-gray-300 rounded-sm focus:border-blue-500 focus:outline-none resize-y min-h-[100px]"
        />
      </div>
      <div className="flex flex-col gap-2 justify">
        <Title>Benefit</Title>
        <textarea
          value={idea.benefit}
          placeholder="Write your answer..."
          onChange={(e) => onInputChange("benefit", e.target.value)}
          className="w-full p-4 border border-gray-300 rounded-sm focus:border-blue-500 focus:outline-none resize-y min-h-[250px]"
        />
        {errors.benefit && (
          <p className="text-sm text-red-500 mt-[-6px]">
            This field is required.
          </p>
        )}
      </div>
      {isAdmin && (
        <>
          <Title>Additional Information</Title>
          <div className="flex flex-col gap-2">
            <SubTitle>Progress Update</SubTitle>
            <textarea
              value={idea.progressUpdate ?? ""}
              placeholder="Write your answer..."
              onChange={(e) => onInputChange("progressUpdate", e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-sm focus:border-blue-500 focus:outline-none resize-y min-h-[100px]"
            />
            <SubTitle>Innovation Metric</SubTitle>
            <textarea
              value={idea.innovationMetric ?? ""}
              placeholder="Write your answer..."
              onChange={(e) =>
                onInputChange("innovationMetric", e.target.value)
              }
              className="w-full p-2 border border-gray-300 rounded-sm focus:border-blue-500 focus:outline-none resize-y min-h-[100px]"
            />
            <SubTitle>Key Stakeholders</SubTitle>
            <textarea
              value={idea.keyStakeholders ?? ""}
              placeholder="Write your answer..."
              onChange={(e) => onInputChange("keyStakeholders", e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-sm focus:border-blue-500 focus:outline-none resize-y min-h-[100px]"
            />
            <SubTitle>Strategy Alignment</SubTitle>
            <textarea
              value={idea.strategyAlignment ?? ""}
              placeholder="Write your answer..."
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
      <IdeaVoteButtons
        readonlyButtons
        upVotes={idea?.votes?.filter((id) => id?.voteStatus > 0).length ?? 0}
        downVotes={idea?.votes?.filter((id) => id?.voteStatus < 0).length ?? 0}
        ideaScore={idea.innovationScore}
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
      <SideBarInput
        name="userId"
        subtitle="Posted By"
        type="text"
        content={postedUsernameLoading ? "-" : postedUsername}
        onChange={onInputChange}
        isEditable={false}
      />
      <SideBarInput
        name="createdDate"
        subtitle="Posted on"
        type="date"
        content={
          idea.createdDate
            ? new Date(idea.createdDate).toLocaleDateString()
            : new Date()
        }
        onChange={onInputChange}
        isEditable={false}
      />
      <SideBarInput
        name="towards2050Ids"
        subtitle="Toward 2050"
        type="checkboxSelect"
        content={idea.towards2050Ids ?? [""]}
        onChange={onInputChange}
        options={toward2050s?.map((towards2050) => ({
          value: towards2050.id,
          label: towards2050.name,
        }))}
      />
      {errors.toward2050 && (
        <p className="text-sm text-red-500 mt-[-20px]">
          This field is required.
        </p>
      )}
      <SideBarInput
        name="successPillarIds"
        subtitle="Success Pillars"
        type="checkboxSelect"
        content={idea.successPillarIds ?? [""]}
        onChange={onInputChange}
        options={successPillars?.map((successPillar) => ({
          value: successPillar.id,
          label: successPillar.name,
        }))}
      />
      {errors.successPillars && (
        <p className="text-sm text-red-500 mt-[-20px]">
          This field is required.
        </p>
      )}
      <SideBarInput
        name="impactIds"
        subtitle="Impact"
        type="checkboxSelect"
        content={idea.impactIds ?? [""]}
        onChange={onInputChange}
        options={impacts?.map((impact) => ({
          value: impact.id,
          label: impact.name,
        }))}
      />
      {errors.impact && (
        <p className="text-sm text-red-500 mt-[-20px]">
          This field is required.
        </p>
      )}
      <SideBarInput
        name="ideatorClusterId"
        subtitle="Cluster (Ideator)"
        type="select"
        content={idea.ideatorClusterId ?? ""}
        onChange={onInputChange}
        options={clusters?.map((cluster) => ({
          value: cluster.id,
          label: cluster.name,
        }))}
      />
      <SideBarInput
        name="stageId"
        subtitle="Current Stage"
        type="select"
        content={idea.stageId ?? ""}
        onChange={onInputChange}
        options={stages?.map((stage) => ({
          value: stage.id,
          label: stage.name,
        }))}
      />
      <SideBarInput
        name="innovationMetric"
        subtitle="Type Of Innovation"
        type="checkboxSelect"
        content={idea.innovationTypeId ?? ""}
        onChange={onInputChange}
        options={[
          ...(innovationTypes?.map((innovationTypeId) => ({
            value: innovationTypeId.id,
            label: innovationTypeId.name,
          })) ?? []),
          {
            value: "",
            label: "No selection",
          },
        ]}
      />
      <SideBarInput
        name="assignedClusterId"
        subtitle="Cluster (Assigned)"
        type="select"
        content={idea.assignedClusterId ?? ""}
        onChange={onInputChange}
        options={clusters
          ?.filter((cluster) => cluster.name !== "Ideathon") // Filter out "Ideathon" for Assigned (not relevant option)
          .map((cluster) => ({
            value: cluster.id,
            label: cluster.name,
          }))}
      />
      <SideBarInput
        name="innovationScore"
        subtitle="Innovation Score"
        type="number"
        content={idea.innovationScore ?? 0}
        onChange={onInputChange}
      />
      <SideBarInput
        name="generatedScore"
        subtitle="Generated Score"
        type="text"
        content={
          +idea.innovationScore + //
          // sum of all votes
          (idea?.votes?.reduce((acc, curr) => {
            return acc + curr.voteStatus;
          }, 0) ?? 0)
        }
        onChange={onInputChange}
        isEditable={false}
      />
      <SideBarInput
        name="panelDate"
        subtitle="Panel Date"
        type="date"
        content={idea.panelDate ? new Date(idea.panelDate) : undefined}
        onChange={onInputChange}
      />
      <SideBarInput
        name="approvalUserId"
        subtitle="Approved By"
        type="text"
        content={approvalUsernameLoading ? "-" : approvalUsername}
        onChange={onInputChange}
        isEditable={false}
      />
      <SideBarInput
        name="approvalDate"
        subtitle="Approval Date"
        type="date"
        content={
          idea?.approval?.approvalDate
            ? new Date(idea?.approval?.approvalDate).toLocaleDateString()
            : "-"
        }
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
      editMode={true}
    />
  );
}
