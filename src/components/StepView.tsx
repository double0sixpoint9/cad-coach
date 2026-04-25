import { useState } from 'react';
import type { Project } from '../types';
import { useStore } from '../store';

type Props = {
  project: Project;
  onExit: () => void;
  onComplete: () => void;
};

export default function StepView({ project, onExit, onComplete }: Props) {
  const { progress, startProject, advanceStep, skipStep, completeProject } = useStore();
  const [hintVisible, setHintVisible] = useState(false);

  const proj = progress[project.id];
  if (!proj) {
    startProject(project.id);
    return null;
  }

  const currentIndex = proj.currentStep;
  const step = project.steps[currentIndex];
  const totalSteps = project.steps.length;
  const isLastStep = currentIndex === totalSteps - 1;
  const progressPct = Math.round((currentIndex / totalSteps) * 100);

  const handleDone = () => {
    setHintVisible(false);
    if (isLastStep) {
      completeProject(project.id, totalSteps);
      onComplete();
    } else {
      advanceStep(project.id);
    }
  };

  const handleSkip = () => {
    setHintVisible(false);
    if (isLastStep) {
      completeProject(project.id, totalSteps);
      onComplete();
    } else {
      skipStep(project.id);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0f1115]">
      {/* Top bar */}
      <div className="flex items-center justify-between px-4 py-4 border-b border-slate-800">
        <span className="text-white font-semibold text-sm truncate max-w-[40%]">{project.title}</span>
        <span className="text-slate-400 text-sm font-medium">
          Step {currentIndex + 1} of {totalSteps}
        </span>
        <button
          onClick={onExit}
          className="text-slate-500 hover:text-slate-300 text-sm transition-colors duration-200 px-3 py-1.5 rounded-lg hover:bg-slate-800"
        >
          exit
        </button>
      </div>

      {/* Progress bar */}
      <div className="h-1 bg-slate-800">
        <div
          className="h-full bg-purple-500 transition-all duration-300 ease-out"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col items-center justify-center px-4 py-8">
        <div className="w-full max-w-xl">
          {/* Step card */}
          <div className="bg-[#1a1d24] rounded-2xl border border-slate-800 p-6 mb-6">
            <p className="text-xs font-medium text-purple-400 uppercase tracking-wider mb-3">
              Step {currentIndex + 1}
            </p>
            <h2 className="text-white text-xl font-bold mb-4 leading-snug">{step.title}</h2>
            <p className="text-slate-300 text-lg leading-relaxed">{step.instruction}</p>

            {step.image && (
              <img
                src={step.image}
                alt="step visual"
                className="mt-4 w-full rounded-xl object-cover max-h-48"
              />
            )}

            {hintVisible && step.hint && (
              <div className="mt-4 p-4 bg-purple-500/10 border border-purple-500/30 rounded-xl">
                <p className="text-xs font-medium text-purple-400 mb-1">hint</p>
                <p className="text-slate-300 text-sm leading-relaxed">{step.hint}</p>
              </div>
            )}
          </div>

          {/* Action buttons */}
          <div className="flex flex-col gap-3">
            <button
              onClick={handleDone}
              className="w-full min-h-[52px] bg-purple-600 hover:bg-purple-500 text-white font-semibold text-base rounded-xl transition-colors duration-200 px-6 py-3"
            >
              {isLastStep ? 'done — finish project 🎉' : 'done, next step →'}
            </button>

            {step.hint && (
              <button
                onClick={() => setHintVisible(!hintVisible)}
                className="w-full min-h-[52px] bg-[#1a1d24] hover:bg-[#22263a] border border-slate-700 hover:border-purple-500/50 text-slate-300 font-medium text-base rounded-xl transition-all duration-200 px-6 py-3"
              >
                {hintVisible ? 'hide hint' : 'show me'}
              </button>
            )}

            <button
              onClick={handleSkip}
              className="w-full min-h-[52px] text-slate-600 hover:text-slate-400 font-medium text-sm rounded-xl transition-colors duration-200 px-6 py-3"
            >
              stuck, skip this step
            </button>
          </div>

          {/* Tinkercad link */}
          <div className="mt-6 text-center">
            <a
              href="https://www.tinkercad.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-slate-600 hover:text-purple-400 transition-colors duration-200 inline-flex items-center gap-1.5"
            >
              <span>open tinkercad ↗</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
