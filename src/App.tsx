import { useState, useEffect } from 'react';
import { useStore } from './store';
import { allProjects } from './projects/loader';
import type { Project } from './types';
import HomeView from './components/HomeView';
import StepView from './components/StepView';
import WinView from './components/WinView';
import TutorialView from './components/TutorialView';

type View =
  | { name: 'tutorial' }
  | { name: 'home' }
  | { name: 'project'; project: Project }
  | { name: 'win'; project: Project };

export default function App() {
  const { tutorialCompleted, startProject, progress } = useStore();
  const [view, setView] = useState<View>({ name: 'home' });

  useEffect(() => {
    if (!tutorialCompleted) {
      setView({ name: 'tutorial' });
    }
  }, [tutorialCompleted]);

  const goHome = () => setView({ name: 'home' });

  const selectProject = (project: Project) => {
    startProject(project.id);
    setView({ name: 'project', project });
  };

  const handleProjectComplete = (project: Project) => {
    setView({ name: 'win', project });
  };

  const handleResumeOrStart = (project: Project) => {
    const proj = progress[project.id];
    if (proj && !proj.completed) {
      setView({ name: 'project', project });
    } else {
      selectProject(project);
    }
  };

  if (view.name === 'tutorial') {
    return <TutorialView onFinish={goHome} />;
  }

  if (view.name === 'home') {
    return (
      <HomeView
        projects={allProjects}
        onSelectProject={handleResumeOrStart}
      />
    );
  }

  if (view.name === 'project') {
    return (
      <StepView
        project={view.project}
        onExit={goHome}
        onComplete={() => handleProjectComplete(view.project)}
      />
    );
  }

  if (view.name === 'win') {
    return (
      <WinView
        project={view.project}
        onBackToProjects={goHome}
        onDoAnother={goHome}
      />
    );
  }

  return null;
}
