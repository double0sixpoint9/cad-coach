import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { ProjectProgress } from './types';

type Store = {
  tutorialCompleted: boolean;
  progress: Record<string, ProjectProgress>;
  streak: { count: number; lastActiveDate: string };
  totalCompleted: number;

  completeTutorial: () => void;
  startProject: (projectId: string) => void;
  advanceStep: (projectId: string) => void;
  skipStep: (projectId: string) => void;
  completeProject: (projectId: string, totalSteps: number) => void;
  resetProgress: () => void;
};

const today = () => new Date().toISOString().slice(0, 10);

const initialState = {
  tutorialCompleted: false,
  progress: {} as Record<string, ProjectProgress>,
  streak: { count: 0, lastActiveDate: '' },
  totalCompleted: 0,
};

export const useStore = create<Store>()(
  persist(
    (set, get) => ({
      ...initialState,

      completeTutorial: () => set({ tutorialCompleted: true }),

      startProject: (projectId) => {
        const { progress } = get();
        if (!progress[projectId]) {
          set({
            progress: {
              ...progress,
              [projectId]: {
                currentStep: 0,
                completed: false,
                skippedSteps: [],
                startedAt: Date.now(),
              },
            },
          });
        }
      },

      advanceStep: (projectId) => {
        const { progress } = get();
        const proj = progress[projectId];
        if (!proj) return;
        set({
          progress: {
            ...progress,
            [projectId]: { ...proj, currentStep: proj.currentStep + 1 },
          },
        });
      },

      skipStep: (projectId) => {
        const { progress } = get();
        const proj = progress[projectId];
        if (!proj) return;
        set({
          progress: {
            ...progress,
            [projectId]: {
              ...proj,
              currentStep: proj.currentStep + 1,
              skippedSteps: [...proj.skippedSteps, proj.currentStep],
            },
          },
        });
      },

      completeProject: (projectId, totalSteps) => {
        const { progress, streak, totalCompleted } = get();
        const proj = progress[projectId];
        if (!proj) return;

        const todayStr = today();
        const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
        let newStreak = streak;
        if (streak.lastActiveDate === todayStr) {
          newStreak = streak;
        } else if (streak.lastActiveDate === yesterday) {
          newStreak = { count: streak.count + 1, lastActiveDate: todayStr };
        } else {
          newStreak = { count: 1, lastActiveDate: todayStr };
        }

        set({
          totalCompleted: totalCompleted + 1,
          streak: newStreak,
          progress: {
            ...progress,
            [projectId]: {
              ...proj,
              completed: true,
              currentStep: totalSteps - 1,
              completedAt: Date.now(),
            },
          },
        });
      },

      resetProgress: () => set(initialState),
    }),
    { name: 'cad-coach-store' }
  )
);
