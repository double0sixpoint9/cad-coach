export type Step = {
  title: string;
  instruction: string;
  hint?: string;
  image?: string;
};

export type Project = {
  id: string;
  title: string;
  description: string;
  difficulty: 1 | 2 | 3 | 4 | 5;
  estimatedMinutes: number;
  thumbnail?: string;
  skillsLearned: string[];
  requiresCompletion?: string[];
  steps: Step[];
};

export type ProjectProgress = {
  currentStep: number;
  completed: boolean;
  skippedSteps: number[];
  startedAt: number;
  completedAt?: number;
};
