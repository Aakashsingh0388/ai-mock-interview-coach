// Interview state management

export type InterviewPhase = 
  | 'landing'
  | 'name-entry'
  | 'greeting'
  | 'role-selection'
  | 'interview'
  | 'generating-feedback'
  | 'evaluation'

export type Role = 
  | 'Frontend Developer'
  | 'Backend Developer'
  | 'Full Stack Developer'
  | 'Data Analyst'
  | 'Machine Learning Engineer'
  | 'UI/UX Designer'

export const ROLES: Role[] = [
  'Frontend Developer',
  'Backend Developer',
  'Full Stack Developer',
  'Data Analyst',
  'Machine Learning Engineer',
  'UI/UX Designer',
]

export const TOTAL_QUESTIONS = 15

// Answer record for evaluation
export interface AnswerRecord {
  questionIndex: number
  question: string
  answer: string
}

export interface EvaluationResult {
  overallScore: number
  strengths: string[]
  weaknesses: string[]
  improvements: string[]
  roleReadiness: string
}
