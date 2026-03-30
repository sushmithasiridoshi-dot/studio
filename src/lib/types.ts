
export type Role = 'STUDENT' | 'BRANCH_LEADER' | 'ADMIN';

export type User = {
  id: string;
  name: string;
  email: string;
  branch: string;
  role: Role;
  hasVotedBranch: boolean;
  hasVotedPresident: boolean;
  avatar?: string;
};

export type Candidate = {
  id: string;
  name: string;
  branch: string;
  position: 'BRANCH_LEADER' | 'PRESIDENT';
  manifesto: string;
  imageUrl: string;
  votes: number;
};

export type Election = {
  id: string;
  title: string;
  status: 'PENDING' | 'ACTIVE' | 'COMPLETED';
  type: 'BRANCH' | 'COLLEGE';
  startTime: string;
  endTime: string;
};
