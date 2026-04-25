import type { Project } from '../types';

type Status = 'new' | 'in-progress' | 'completed';

type Props = {
  project: Project;
  status: Status;
  locked: boolean;
  lockedByProject?: Project;
  onClick: () => void;
};

const difficultyDots = (level: number) =>
  Array.from({ length: 5 }, (_, i) => (
    <span
      key={i}
      className={`inline-block w-2 h-2 rounded-full ${i < level ? 'bg-purple-500' : 'bg-slate-700'}`}
    />
  ));

const statusBadge = (status: Status) => {
  if (status === 'completed')
    return (
      <span className="text-xs font-medium text-emerald-400 bg-emerald-400/10 px-2 py-0.5 rounded-full">
        completed ✓
      </span>
    );
  if (status === 'in-progress')
    return (
      <span className="text-xs font-medium text-yellow-400 bg-yellow-400/10 px-2 py-0.5 rounded-full">
        in progress
      </span>
    );
  return (
    <span className="text-xs font-medium text-slate-400 bg-slate-700/50 px-2 py-0.5 rounded-full">
      new
    </span>
  );
};

export default function ProjectCard({ project, status, locked, lockedByProject, onClick }: Props) {
  return (
    <div
      className={`relative rounded-2xl bg-[#1a1d24] border transition-all duration-200 overflow-hidden
        ${locked
          ? 'border-slate-800 opacity-50 cursor-not-allowed'
          : 'border-slate-800 hover:border-purple-500/50 cursor-pointer hover:shadow-lg hover:shadow-purple-500/5'
        }`}
      onClick={onClick}
      title={locked && lockedByProject ? `finish "${lockedByProject.title}" first` : undefined}
    >
      {/* Thumbnail */}
      <div className="h-28 bg-[#12141a] flex items-center justify-center relative">
        {project.thumbnail ? (
          <img src={project.thumbnail} alt={project.title} className="w-full h-full object-cover" />
        ) : (
          <span className="text-slate-600 text-sm font-medium">{project.title}</span>
        )}
        {locked && (
          <div className="absolute inset-0 flex items-center justify-center bg-[#0f1115]/60">
            <span className="text-2xl">🔒</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-1">
          <h3 className="text-white font-semibold text-base leading-snug">{project.title}</h3>
          {statusBadge(status)}
        </div>
        <p className="text-slate-500 text-sm leading-snug mb-3">{project.description}</p>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            {difficultyDots(project.difficulty)}
          </div>
          <span className="text-xs text-slate-500">~{project.estimatedMinutes} min</span>
        </div>
      </div>
    </div>
  );
}
