import type { Project } from '../types';
import { useStore } from '../store';
import ProjectCard from './ProjectCard';

type Props = {
  projects: Project[];
  onSelectProject: (project: Project) => void;
};

export default function HomeView({ projects, onSelectProject }: Props) {
  const { streak, totalCompleted, progress, resetProgress } = useStore();

  const handleReset = () => {
    if (confirm('reset all progress? this cannot be undone.')) {
      resetProgress();
    }
  };

  const completedIds = new Set(
    Object.entries(progress)
      .filter(([, p]) => p.completed)
      .map(([id]) => id)
  );

  const isLocked = (project: Project) =>
    project.requiresCompletion?.some((id) => !completedIds.has(id)) ?? false;

  const lockingProject = (project: Project): Project | undefined => {
    if (!project.requiresCompletion) return undefined;
    const missingId = project.requiresCompletion.find((id) => !completedIds.has(id));
    return missingId ? projects.find((p) => p.id === missingId) : undefined;
  };

  return (
    <div className="min-h-screen px-4 py-8 max-w-3xl mx-auto">
      <div className="flex items-start justify-between mb-2">
        <div>
          <h1 className="text-4xl font-bold text-white tracking-tight">CAD Coach</h1>
          <p className="text-slate-400 mt-1 text-base">let's actually finish a project for once</p>
        </div>
        <div className="flex flex-col items-end gap-2 pt-1">
          <div className="flex items-center gap-3">
            {streak.count > 0 && (
              <span className="text-sm font-medium text-orange-400 bg-orange-400/10 px-3 py-1.5 rounded-full">
                🔥 {streak.count} day streak
              </span>
            )}
            {totalCompleted > 0 && (
              <span className="text-sm font-medium text-purple-400 bg-purple-400/10 px-3 py-1.5 rounded-full">
                {totalCompleted} {totalCompleted === 1 ? 'project' : 'projects'} done
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
        {projects.map((project) => {
          const locked = isLocked(project);
          const blocker = lockingProject(project);
          const proj = progress[project.id];
          const status = proj?.completed ? 'completed' : proj ? 'in-progress' : 'new';

          return (
            <ProjectCard
              key={project.id}
              project={project}
              status={status}
              locked={locked}
              lockedByProject={blocker}
              onClick={() => !locked && onSelectProject(project)}
            />
          );
        })}
      </div>

      <div className="mt-12 text-center">
        <button
          onClick={handleReset}
          className="text-xs text-slate-600 hover:text-slate-400 transition-colors duration-200 underline underline-offset-2"
        >
          reset all progress
        </button>
      </div>
    </div>
  );
}
