import React, { useState } from 'react';
import { Briefcase, GraduationCap, School, Presentation, ArrowRight, Check, Sparkles } from 'lucide-react';
import { LearnerType, LearningGoal, Level, UserProfile } from '../types';

interface OnboardingModalProps {
  initialProfile: UserProfile;
  onComplete: (profile: UserProfile) => void;
}

const LEARNER_TYPES: { id: LearnerType; title: string; ta: string; desc: string; icon: React.ReactNode }[] = [
  { id: 'school', title: 'School Student', ta: 'பள்ளி மாணவர்', desc: 'Alphabet, grammar basics & classroom confidence', icon: <School className="h-5 w-5" /> },
  { id: 'college', title: 'College Student', ta: 'கல்லூரி மாணவர்', desc: 'Classes, projects, discussions & fresher interviews', icon: <GraduationCap className="h-5 w-5" /> },
  { id: 'professor', title: 'Professor / Educator', ta: 'பேராசிரியர் / ஆசிரியர்', desc: 'Lectures, mentoring, research & academic clarity', icon: <Presentation className="h-5 w-5" /> },
  { id: 'professional', title: 'Working Professional', ta: 'பணிபுரிபவர்', desc: 'Meetings, emails, client calls & career growth', icon: <Briefcase className="h-5 w-5" /> },
];

const LEVELS: { id: Level; title: string; ta: string; desc: string }[] = [
  { id: 'beginner', title: 'Beginner', ta: 'தொடக்க நிலை', desc: 'I know basic words & want clear everyday sentences.' },
  { id: 'intermediate', title: 'Intermediate', ta: 'இடைநிலை', desc: 'I understand well but hesitate while speaking aloud.' },
  { id: 'advanced', title: 'Advanced', ta: 'மேம்பட்ட நிலை', desc: 'I speak well & want executive, teaching, or interview fluency.' },
];

const GOALS: { id: LearningGoal; label: string; ta: string }[] = [
  { id: 'daily_conversation', label: 'Daily conversation', ta: 'அன்றாட உரையாடல்' },
  { id: 'college', label: 'College & study', ta: 'கல்லூரி & படிப்பு' },
  { id: 'teaching', label: 'Teaching & academic', ta: 'கற்பித்தல் & ஆராய்ச்சி' },
  { id: 'workplace', label: 'Workplace & clients', ta: 'பணியிடம் & வாடிக்கையாளர்' },
  { id: 'interview', label: 'Job interviews', ta: 'வேலை நேர்காணல்' },
];

const TIMES: (10 | 15 | 20 | 30)[] = [10, 15, 20, 30];

export const OnboardingModal: React.FC<OnboardingModalProps> = ({ initialProfile, onComplete }) => {
  const [step, setStep] = useState(1);
  const [draft, setDraft] = useState<UserProfile>({ ...initialProfile });

  const finish = () => {
    onComplete({ ...draft, onboarded: true });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C2421]/55 p-4 backdrop-blur-xs">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="onboarding-title"
        className="w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-3xl bg-[#FAF7F2] border border-[#E8E1D5] shadow-2xl p-6 sm:p-8 animate-fade-in"
      >
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2.5">
            <div className="h-10 w-10 rounded-2xl bg-[#0F6B5E] text-white flex items-center justify-center font-extrabold text-lg">
              S
            </div>
            <div>
              <p className="font-bold text-[#1C2421] leading-tight">SpeakStep English</p>
              <p className="text-xs text-[#6E7B76] font-tamil">படிப்படியாக ஆங்கிலம் பேசலாம்</p>
            </div>
          </div>
          <span className="rounded-full bg-[#E6F3F0] px-3 py-1 text-xs font-semibold text-[#0F6B5E]">
            Step {step} of 2
          </span>
        </div>

        <div className="flex gap-2 mb-6">
          <div className={`h-1.5 flex-1 rounded-full ${step >= 1 ? 'bg-[#0F6B5E]' : 'bg-[#E8E1D5]'}`} />
          <div className={`h-1.5 flex-1 rounded-full ${step >= 2 ? 'bg-[#0F6B5E]' : 'bg-[#E8E1D5]'}`} />
        </div>

        {step === 1 ? (
          <div className="space-y-6">
            <div>
              <h2 id="onboarding-title" className="text-2xl font-extrabold tracking-tight text-[#1C2421]">
                Welcome! Let’s personalize your path.
              </h2>
              <p className="mt-1 text-sm text-[#4B5853] font-tamil">
                வணக்கம்! உங்களுக்குப் பொருத்தமான பாடங்களைத் தேர்ந்தெடுக்க சில விவரங்கள்.
              </p>
            </div>

            <div>
              <label htmlFor="learner-name" className="block text-sm font-semibold text-[#1C2421] mb-1.5">
                Your first name (optional) <span className="font-tamil font-normal text-[#6E7B76]">• உங்கள் பெயர்</span>
              </label>
              <input
                id="learner-name"
                type="text"
                value={draft.name}
                onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                placeholder="e.g., Priya, Karthik, Dr. Ramesh"
                className="w-full rounded-2xl border border-[#E8E1D5] bg-white px-4 py-3 text-base text-[#1C2421] placeholder:text-[#9AA5A0] focus:border-[#0F6B5E] focus:outline-none"
              />
            </div>

            <div>
              <p className="text-sm font-semibold text-[#1C2421] mb-2.5">
                I am a… <span className="font-tamil font-normal text-[#6E7B76]">• நீங்கள் யார்?</span>
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                {LEARNER_TYPES.map((item) => {
                  const active = draft.learnerType === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setDraft({ ...draft, learnerType: item.id })}
                      className={`text-left rounded-2xl border p-4 transition-all cursor-pointer ${
                        active
                          ? 'border-[#0F6B5E] bg-[#E6F3F0] ring-2 ring-[#0F6B5E]/20'
                          : 'border-[#E8E1D5] bg-white hover:border-[#0F6B5E]/40'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${active ? 'bg-[#0F6B5E] text-white' : 'bg-[#F3EDE2] text-[#4B5853]'}`}>
                          {item.icon}
                        </div>
                        <div>
                          <p className="font-bold text-sm text-[#1C2421]">{item.title}</p>
                          <p className="text-xs font-tamil text-[#0F6B5E]">{item.ta}</p>
                          <p className="text-xs text-[#6E7B76] mt-1 leading-relaxed">{item.desc}</p>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={finish}
                className="text-sm font-medium text-[#6E7B76] hover:text-[#1C2421] cursor-pointer px-2 py-2"
              >
                Skip for now
              </button>
              <button
                type="button"
                onClick={() => setStep(2)}
                className="inline-flex items-center gap-2 rounded-full bg-[#0F6B5E] px-6 py-3 text-sm font-bold text-white hover:bg-[#0B5248] transition-colors cursor-pointer"
              >
                Continue
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div>
              <h2 id="onboarding-title" className="text-2xl font-extrabold tracking-tight text-[#1C2421]">
                Your level, goal & daily rhythm
              </h2>
              <p className="mt-1 text-sm text-[#4B5853] font-tamil">
                நீங்கள் எப்போது வேண்டுமானாலும் இதை Profile & Settings-இல் மாற்றலாம்.
              </p>
            </div>

            <div>
              <p className="text-sm font-semibold text-[#1C2421] mb-2.5">Current English level</p>
              <div className="grid gap-2.5">
                {LEVELS.map((lvl) => {
                  const active = draft.level === lvl.id;
                  return (
                    <button
                      key={lvl.id}
                      type="button"
                      onClick={() => setDraft({ ...draft, level: lvl.id })}
                      className={`flex items-center justify-between rounded-2xl border p-3.5 text-left transition-all cursor-pointer ${
                        active ? 'border-[#0F6B5E] bg-[#E6F3F0]' : 'border-[#E8E1D5] bg-white hover:border-[#0F6B5E]/40'
                      }`}
                    >
                      <div>
                        <p className="font-bold text-sm text-[#1C2421]">
                          {lvl.title} <span className="font-tamil font-normal text-[#0F6B5E] ml-1.5">{lvl.ta}</span>
                        </p>
                        <p className="text-xs text-[#6E7B76] mt-0.5">{lvl.desc}</p>
                      </div>
                      <div className={`h-6 w-6 rounded-full flex items-center justify-center shrink-0 ${active ? 'bg-[#0F6B5E] text-white' : 'border border-[#D9D1C3]'}`}>
                        {active && <Check className="h-3.5 w-3.5" />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold text-[#1C2421] mb-2.5">Main learning goal</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {GOALS.map((g) => {
                  const active = draft.goal === g.id;
                  return (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => setDraft({ ...draft, goal: g.id })}
                      className={`rounded-2xl border px-4 py-3 text-left transition-all cursor-pointer ${
                        active ? 'border-[#0F6B5E] bg-[#E6F3F0]' : 'border-[#E8E1D5] bg-white hover:border-[#0F6B5E]/40'
                      }`}
                    >
                      <p className="font-semibold text-sm text-[#1C2421]">{g.label}</p>
                      <p className="text-xs font-tamil text-[#6E7B76]">{g.ta}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <p className="text-sm font-semibold text-[#1C2421] mb-2">Daily practice time</p>
                <div className="grid grid-cols-4 gap-2">
                  {TIMES.map((mins) => {
                    const active = draft.dailyMinutes === mins;
                    return (
                      <button
                        key={mins}
                        type="button"
                        onClick={() => setDraft({ ...draft, dailyMinutes: mins })}
                        className={`rounded-2xl border py-2.5 text-center font-bold text-xs transition-all cursor-pointer ${
                          active ? 'border-[#0F6B5E] bg-[#0F6B5E] text-white' : 'border-[#E8E1D5] bg-white text-[#1C2421]'
                        }`}
                      >
                        {mins}m
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="text-sm font-semibold text-[#1C2421] mb-2">Tamil support</p>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setDraft({ ...draft, tamilSupport: true })}
                    className={`rounded-2xl border py-2.5 text-xs font-bold cursor-pointer ${
                      draft.tamilSupport ? 'border-[#0F6B5E] bg-[#E6F3F0] text-[#0F6B5E]' : 'border-[#E8E1D5] bg-white text-[#4B5853]'
                    }`}
                  >
                    தமிழ் + EN
                  </button>
                  <button
                    type="button"
                    onClick={() => setDraft({ ...draft, tamilSupport: false })}
                    className={`rounded-2xl border py-2.5 text-xs font-bold cursor-pointer ${
                      !draft.tamilSupport ? 'border-[#0F6B5E] bg-[#E6F3F0] text-[#0F6B5E]' : 'border-[#E8E1D5] bg-white text-[#4B5853]'
                    }`}
                  >
                    English Only
                  </button>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="text-sm font-semibold text-[#4B5853] hover:text-[#1C2421] cursor-pointer px-3 py-2"
              >
                ← Back
              </button>
              <button
                type="button"
                onClick={finish}
                className="inline-flex items-center gap-2 rounded-full bg-[#0F6B5E] px-6 py-3 text-sm font-bold text-white hover:bg-[#0B5248] transition-colors cursor-pointer"
              >
                <Sparkles className="h-4 w-4" />
                Start Learning
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
