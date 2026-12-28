/**
 * Single source of truth for Rohit Patil's LeetCode statistics.
 * Update these values whenever your profile numbers change.
 */

export type DifficultyStat = {
  label: 'Easy' | 'Medium' | 'Hard'
  solved: number
  color: string
}

export type TopicStat = {
  name: string
  solved: number
}

export type TopicGroup = {
  tier: 'Advanced' | 'Intermediate' | 'Fundamental'
  topics: TopicStat[]
}

export type LeetCodeBadge = {
  title: string
  subtitle: string
}

export type LeetCodeConfig = {
  username: string
  profileUrl: string
  totalSolved: number
  contestRating: number
  rank: number
  contestStatus: string
  globalContestRanking: number
  globalContestTotal: number
  contestsAttended: number
  topPercentage: number
  activeDays: number
  maxStreak: number
  submissionsPastYear: number
  primaryLanguage: string
  lastUpdated: string
  difficulty: DifficultyStat[]
  topicGroups: TopicGroup[]
  badges: LeetCodeBadge[]
}

export const leetcodeConfig: LeetCodeConfig = {
  username: 'rohit_patil_897',
  profileUrl: 'https://leetcode.com/u/rohit_patil_897/',
  totalSolved: 347,
  contestRating: 1644,
  rank: 427192,
  contestStatus: 'Knight',
  globalContestRanking: 170976,
  globalContestTotal: 897632,
  contestsAttended: 9,
  topPercentage: 19.33,
  activeDays: 322,
  maxStreak: 247,
  submissionsPastYear: 962,
  primaryLanguage: 'Java',
  lastUpdated: '28 Dec 2026',
  difficulty: [
    { label: 'Easy', solved: 114, color: '#2f8f5b' },
    { label: 'Medium', solved: 201, color: '#c97a0a' },
    { label: 'Hard', solved: 32, color: '#b94842' },
  ],
  topicGroups: [
    {
      tier: 'Advanced',
      topics: [
        { name: 'Dynamic Programming', solved: 61 },
        { name: 'Union Find', solved: 13 },
        { name: 'Divide and Conquer', solved: 10 },
      ],
    },
    {
      tier: 'Intermediate',
      topics: [
        { name: 'Hash Table', solved: 70 },
        { name: 'Binary Search', solved: 43 },
        { name: 'Math', solved: 34 },
      ],
    },
    {
      tier: 'Fundamental',
      topics: [
        { name: 'Array', solved: 195 },
        { name: 'String', solved: 72 },
        { name: 'Sorting', solved: 49 },
      ],
    },
  ],
  badges: [
    { title: '200 Days Badge 2026', subtitle: 'Sustained daily problem solving' },
    { title: 'Annual Badge 2026', subtitle: 'Year-long consistency milestone' },
    { title: '100 Days Badge 2026', subtitle: '100-day active streak milestone' },
  ],
}
