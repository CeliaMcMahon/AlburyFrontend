export type Approval = {
    id: string;
    isApproved: boolean;
    userId: string;
  };
  
  export type Vote = {
    id: string;
    voteStatus: number;
    ideaId: string;
    userId: string;
  };
  
  export type Comment = {
    id: string;
    content: string;
    userId: string;
  };
  
  export type Idea = {
    id: string;
    name: string;
    description: string;
    benefit: string;
    progressUpdate: string;
    innovationMetric: string;
    keyStakeholders: string;
    strategyAlignment: string;
    panelDate?: Date;
    createdDate: Date;
    innovationScore: number;
    assignedClusterId?: string;
    ideatorClusterId?: string;
    stageId?: string;
    innovationTypeId?: string;
    towards2050Ids: string[];
    successPillarIds: string[];
    impactIds: string[];
    approval: Approval;
    votes: Vote[];
    comments: Comment[];
    userId?: string;
  };