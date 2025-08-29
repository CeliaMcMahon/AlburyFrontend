export type Approval = {
  id: string;
  ideaId: string;
  userId: string;
  isApproved: boolean;
  approvalDate: Date;
  createdDate: Date;
};

export type Vote = {
  id: string;
  voteStatus: number;
  ideaId: string;
  userId: string;
};

export type Comment = {
  id: string;
  ideaId: string;
  userId: string;
  content: string;
  createdAt: Date;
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
  panelDate?: string;
  createdDate: Date;
  innovationScore: number;
  assignedClusterId?: string;
  ideatorClusterId?: string;
  stageId: string;
  innovationTypeId?: string;
  towards2050Ids: string[];
  successPillarIds: string[];
  impactIds: string[];
  approval?: Approval;
  votes?: Vote[];
  comments?: Comment[];
  userId?: string;
};

// Pre-defined types for dropdown lists
export type Cluster = {
  id: string;
  name: string;
  isVisible: boolean;
};

export type Impact = {
  id: string;
  name: string;
  isVisible: boolean;
};

export type InnovationType = {
  id: string;
  name: string;
  isVisible: boolean;
};

export type Stage = {
  id: string;
  name: string;
  colour: string;
  isVisible: boolean;
};

export type SuccessPillar = {
  id: string;
  name: string;
  isVisible: boolean;
};

export type Toward2050 = {
  id: string;
  name: string;
  isVisible: boolean;
};

export type GraphUser = {
  id: string;
  displayName: string;
  mail: string;
};

export type GraphDirectoryObject = {
  "@odata.type": string;
  id: string;
  displayName?: string;
  mail?: string;
};