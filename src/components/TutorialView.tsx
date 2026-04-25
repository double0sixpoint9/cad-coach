import { useState } from 'react';
import { useStore } from '../store';

type Props = {
  onFinish: () => void;
};

const SLIDES = [
  {
    emoji: '👋',
    title: 'hey, welcome to CAD Coach',
    body: "so you want to make stuff with a 3D printer. good. this app walks you through real Tinkercad projects, one tiny step at a time. no CAD experience needed.",
  },
  {
    emoji: '🖥️',
    title: 'you need Tinkercad open',
    body: "Tinkercad is a free browser-based 3D modeling tool. open it in another tab and keep this app visible. we'll tell you exactly what to do over there.",
    cta: { label: 'open tinkercad ↗', href: 'https://www.tinkercad.com' },
  },
  {
    emoji: '📋',
    title: 'here\'s what a step looks like',
    body: null,
    demo: {
      title: 'Drag a Box onto the workplane',
      instruction: 'On the right shape panel, find the red Box. Click and drag it onto the gray grid. Drop it anywhere — we\'ll fix the size next.',
      hint: 'The Box is the first shape in the right panel. It\'s a red cube icon. Drag it out and drop it.',
    },
  },
  {
    emoji: '🎮',
    title: 'three buttons, that\'s it',
    body: null,
    buttons: [
      { label: 'done, next step →', style: 'primary', desc: 'you finished the step, move on' },
      { label: 'show me', style: 'secondary', desc: 'reveals a hint — no judgment' },
      { label: 'stuck, skip this step', style: 'tertiary', desc: 'skips the step and keeps going' },
    ],
  },
  {
    emoji: '🚀',
    title: 'okay let\'s go',
    body: "pick a project and start building. the first one is dead simple — a keychain. takes like 10 minutes. you got this.",
  },
];

export default function TutorialView({ onFinish }: Props) {
  const [slide, setSlide] = useState(0);
  const { completeTutorial } = useStore();
  const current = SLIDES[slide];
  const isLast = slide === SLIDES.length - 1;

  const handleNext = () => {
    if (isLast) {
      completeTutorial();
      onFinish();
    } else {
      setSlide(slide + 1);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-12 bg-[#0f1115]">
      <div className="w-full max-w-lg">
        {/* Progress dots */}
        <div className="flex justify-center gap-2 mb-8">
          {SLIDES.map((_, i) => (
            <div
              key={i}
              className={`w-2 h-2 rounded-full transition-all duration-200 ${
                i === slide ? 'bg-purple-500 w-6' : i < slide ? 'bg-purple-500/40' : 'bg-slate-700'
              }`}
            />
          ))}
        </div>

        {/* Card */}
        <div className="bg-[#1a1d24] rounded-2xl border border-slate-800 p-8 mb-6">
          <div className="text-4xl mb-4">{current.emoji}</div>
          <h2 className="text-white text-2xl font-bold mb-4 leading-snug">{current.title}</h2>

          {current.body && (
            <p className="text-slate-300 text-lg leading-relaxed">{current.body}</p>
          )}

          {current.cta && (
            <a
              href={current.cta.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-4 px-5 py-3 bg-purple-600 hover:bg-purple-500 text-white font-semibold rounded-xl transition-colors duration-200 text-sm"
            >
              {current.cta.label}
            </a>
          )}

          {current.demo && (
            <div className="mt-2 p-4 bg-[#12141a] rounded-xl border border-slate-700">
              <p className="text-xs text-purple-400 font-medium uppercase tracking-wider mb-2">Step 1</p>
              <p className="text-white font-semibold mb-2">{current.demo.title}</p>
              <p className="text-slate-300 text-sm leading-relaxed mb-3">{current.demo.instruction}</p>
              <div className="p-3 bg-purple-500/10 border border-purple-500/30 rounded-lg">
                <p className="text-xs text-purple-400 font-medium mb-1">hint</p>
                <p className="text-slate-400 text-xs">{current.demo.hint}</p>
              </div>
            </div>
          )}

          {current.buttons && (
            <div className="mt-2 flex flex-col gap-3">
              {current.buttons.map((btn, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div
                    className={`px-4 py-2.5 rounded-lg text-sm font-medium flex-shrink-0 ${
                      btn.style === 'primary'
                        ? 'bg-purple-600 text-white'
                        : btn.style === 'secondary'
                        ? 'bg-[#12141a] border border-slate-700 text-slate-300'
                        : 'text-slate-600'
                    }`}
                  >
                    {btn.label}
                  </div>
                  <p className="text-slate-500 text-sm">{btn.desc}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Navigation */}
        <div className="flex gap-3">
          {slide > 0 && (
            <button
              onClick={() => setSlide(slide - 1)}
              className="min-h-[52px] px-6 py-3 bg-[#1a1d24] border border-slate-700 text-slate-400 font-medium rounded-xl hover:text-slate-300 transition-colors duration-200"
            >
              ← back
            </button>
          )}
          <button
            onClick={handleNext}
            className="flex-1 min-h-[52px] bg-purple-600 hover:bg-purple-500 text-white font-semibold text-base rounded-xl transition-colors duration-200 px-6 py-3"
          >
            {isLast ? "ok let's go →" : 'next →'}
          </button>
        </div>
      </div>
    </div>
  );
}
