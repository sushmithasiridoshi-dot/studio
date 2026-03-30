
import { User, Candidate, Election } from './types';

export const MOCK_USERS: User[] = [
  {
    id: '1',
    name: 'Alex Johnson',
    email: 'alex@college.edu',
    branch: 'Computer Science',
    role: 'STUDENT',
    hasVotedBranch: false,
    hasVotedPresident: false,
    avatar: 'https://picsum.photos/seed/alex/100/100'
  },
  {
    id: '2',
    name: 'Sarah Smith',
    email: 'sarah@college.edu',
    branch: 'Electrical',
    role: 'BRANCH_LEADER',
    hasVotedBranch: true,
    hasVotedPresident: false,
    avatar: 'https://picsum.photos/seed/sarah/100/100'
  },
  {
    id: '3',
    name: 'Admin User',
    email: 'admin@college.edu',
    branch: 'Administration',
    role: 'ADMIN',
    hasVotedBranch: true,
    hasVotedPresident: true,
    avatar: 'https://picsum.photos/seed/admin/100/100'
  }
];

export const MOCK_CANDIDATES: Candidate[] = [
  {
    id: 'c1',
    name: 'David Miller',
    branch: 'Computer Science',
    position: 'BRANCH_LEADER',
    manifesto: 'I will push for 24/7 lab access and modern GPU clusters for AI research.',
    imageUrl: 'https://picsum.photos/seed/c1/400/400',
    votes: 45
  },
  {
    id: 'c2',
    name: 'Emily Chen',
    branch: 'Computer Science',
    position: 'BRANCH_LEADER',
    manifesto: 'Focusing on mental health resources and industry partnership programs.',
    imageUrl: 'https://picsum.photos/seed/c2/400/400',
    votes: 32
  },
  {
    id: 'c3',
    name: 'James Wilson',
    branch: 'All',
    position: 'PRESIDENT',
    manifesto: 'Unifying all branches for a better campus experience and improved housing.',
    imageUrl: 'https://picsum.photos/seed/c3/400/400',
    votes: 12
  }
];

export const MOCK_ELECTIONS: Election[] = [
  {
    id: 'e1',
    title: 'CS Branch Leader Election 2024',
    status: 'ACTIVE',
    type: 'BRANCH',
    startTime: '2024-03-20T08:00:00Z',
    endTime: '2024-03-22T20:00:00Z'
  },
  {
    id: 'e2',
    title: 'College President Election 2024',
    status: 'PENDING',
    type: 'COLLEGE',
    startTime: '2024-03-25T08:00:00Z',
    endTime: '2024-03-27T20:00:00Z'
  }
];
