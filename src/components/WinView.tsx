import type { Project } from '../types';
import { useStore } from '../store';
import { allProjects } from '../projects/loader';

type Props = {
  project: Project;
  onBackToProjects: () => void;
  onDoAnother: () => void;
};

const formatDuration = (ms: number) => {
  const mins = Math.floor(ms / 60000);
  if (mins < 1) return 'under a minute';
  if (mins === 1) return '1 minute';
  return `${mins} minutes`;
};

export default function WinView({ project, onBackToProjects, onDoAnother }: Props) {
  const { progress } = useStore();
  const proj = progress[project.id];

  const duration =
    proj?.completedAt && proj?.startedAt
      ? formatDuration(proj.completedAt - proj.startedAt)
      : '—';
  const stepsCompleted = project.steps.length - (proj?.skippedSteps.length ?? 0);
  const stepsSkipped = proj?.skippedSteps.length ?? 0;

  const completedProjectIds = new Set(
    Object.entries(progress)
      .filter(([, p]) => p.completed)
      .map(([id]) => id)
  );

  const newlyUnlocked = allProjects.filter((p) => {
    if (p.id === project.id) return false;
    if (completedProjectIds.has(p.id)) return false;
    return p.requiresCompletion?.every((id) => completedProjectIds.has(id)) ?? false;
  });

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-12 bg-[#0f1115]">
      <div className="w-full max-w-xl">
        {/* Thumbnail */}
        <div className="h-36 bg-[#1a1d24] rounded-2xl border border-slate-800 flex items-center justify-center mb-8">
          {project.thumbnail ? (
            <img
              src={project.thumbnail}
              alt={project.title}
              className="w-full h-full object-cover rounded-2xl"
            />
          ) : (
            <span className="text-slate-500 text-sm">{project.title}</span>
          )}
        </div>

        {/* Win header */}
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-white mb-3">You made it.</h1>
          <p className="text-slate-400 text-lg">
            you made a thing!! go print it u legend
          </p>
        </div>

        {/* Export reminder */}
        <div className="bg-purple-500/10 border border-purple-500/30 rounded-2xl p-5 mb-6">
          <p className="text-purple-300 font-semibold mb-1">reminder: export your STL</p>
          <p className="text-slate-400 text-sm leading-relaxed">
            top right corner in Tinkercad → <strong className="text-slate-300">Export</strong> → choose <strong className="text-slate-300">.STL</strong>. that's your print file.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="bg-[#1a1d24] rounded-xl border border-slate-800 p-4 text-center">
            <p className="text-white font-bold text-xl">{duration}</p>
            <p className="text-slate-500 text-xs mt-1">time taken</p>
          </div>
          <div className="bg-[#1a1d24] rounded-xl border border-slate-800 p-4 text-center">
            <p className="text-white font-bold text-xl">{stepsCompleted}</p>
            <p className="text-slate-500 text-xs mt-1">steps done</p>
          </div>
          <div className="bg-[#1a1d24] rounded-xl border border-slate-800 p-4 text-center">
            <p className="text-white font-bold text-xl">{stepsSkipped}</p>
            <p className="text-slate-500 text-xs mt-1">steps skipped</p>
          </div>
        </div>

        {/* Unlocked projects */}
        {newlyUnlocked.length > 0 && (
          <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-2xl p-4 mb-6">
            <p className="text-emerald-400 font-semibold text-sm mb-1">you unlocked:</p>
            <ul className="space-y-1">
              {newlyUnlocked.map((p) => (
                <li key={p.id} className="text-slate-300 text-sm">
                  → {p.title}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Actions */}
        <div className="flex flex-col gap-3">
          <button
            onClick={onDoAnother}
            className="w-full min-h-[52px] bg-purple-600 hover:bg-purple-500 text-white font-semibold text-base rounded-xl transition-colors duration-200 px-6 py-3"
          >
            do another one
          </button>
          <button
            onClick={onBackToProjects}
            className="w-full min-h-[52px] bg-[#1a1d24] hover:bg-[#22263a] border border-slate-700 text-slate-300 font-medium text-base rounded-xl transition-colors duration-200 px-6 py-3"
          >
            back to projects
          </button>
        </div>
      </div>
    </div>
  );
}
