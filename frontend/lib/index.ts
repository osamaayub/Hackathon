export { api, ApiError } from './api';
export type {
  SessionResponse,
  Role,
  HackathonStatus,
  TeamRole,
  User,
  Hackathon,
  Paginated,
  TeamMember,
  Team,
  HackathonDetail,
  Submission,
  TeamSubmission,
  Task,
  TaskCompletion,
  ScheduleItem,
} from './api';
export { AuthProvider, useAuth } from './auth';
export { SITE_URL, SITE_NAME, SITE_DESCRIPTION } from './config';
export { phaseOf, dateRange, formatDate } from './hackathon';
export type { Phase } from './hackathon';
export { useProjects, useLeaderboard, emptyStats, statsOf, useProfileActivity } from './hooks';
export type { ProjectEntry, ProjectsData, LeaderboardRow, HackathonEntry, ActivityStats } from './hooks';
export { cn } from './utils';
