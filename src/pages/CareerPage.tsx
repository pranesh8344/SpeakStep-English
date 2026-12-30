import React, { useState } from 'react';
import { Briefcase, Copy, Check, Mic, MessageSquare, Sparkles } from 'lucide-react';
import { AIRole, AppState, Level } from '../types';
import { INTERVIEW_QUESTIONS, ROLEPLAY_SCENARIOS, WORKPLACE_PHRASES } from '../data/career';
import { SpeakButton } from '../components/SpeakButton';

interface CareerPageProps {
  state: AppState;
  onLaunchAI: (opts: { topic: string; role: AIRole; level: Level }) => void;
}

export const CareerPage: React.FC<CareerPageProps> = ({ state, onLaunchAI }) => {
  const [tab, setTab] = useState<'interview' | 'phrases' | 'roleplay'>('interview');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Interactive self-introduction builder
  const [introName, setIntroName] = useState(state.profile.name || 'Karthik');
  const [introRole, setIntroRole] = useState(
    state.profile.learnerType === 'professional' ? 'a Junior Software Engineer' : 'a final-year B.Sc. graduate'
  );
  const [introCity, setIntroCity] = useState('Coimbatore');
  const [introStrength, setIntroStrength] = useState('staying calm under pressure and learning quickly');
  const [introGoal, setIntroGoal] = useState('contribute to a collaborative team while growing my communication skills');

  const tamil = state.profile.tamilSupport;
  const { rate, voiceName } = state.speech;

  const builtIntro = `Good morning! Thank you for this opportunity. I am ${introName}, ${introRole} from ${introCity}. My key strength is ${introStrength}. I am excited to join a supportive environment where I can ${introGoal}.`;

  const copyText = (text: string, id: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedId(id);
    window.setTimeout(() => setCopiedId(null), 1500);
  };

  return (
    <div className="space-y-5 animate-fade-in">
      <section className="rounded-3xl bg-white border border-[#E8E1D5] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#D97724]">
            <Briefcase className="h-3.5 w-3.5" />
            Career & Professional Communication
          </span>
          <h2 className="text-xl font-extrabold text-[#1C2421] mt-1">Work & Interview English</h2>
          {tamil && (
            <p className="text-xs font-tamil text-[#6E7B76] mt-0.5">
              கல்லூரி மாணவர்கள் மற்றும் பணிபுரிபவர்களுக்கான நேர்காணல் & பணியிடப் பயிற்சி.
            </p>
          )}
        </div>
        <button
          type="button"
          onClick={() => onLaunchAI({ topic: 'Introduce yourself', role: 'interviewer', level: state.profile.level })}
          className="inline-flex items-center gap-2 rounded-full bg-[#0F6B5E] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#0B5248] cursor-pointer shrink-0 self-start sm:self-auto"
        >
          <Mic className="h-4 w-4" />
          Start Mock Interview
        </button>
      </section>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'interview', label: 'Interview Prep', icon: Sparkles },
          { id: 'phrases', label: 'Workplace & Email Phrases', icon: MessageSquare },
          { id: 'roleplay', label: 'AI Role-Play Scenarios', icon: Mic },
        ].map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id as 'interview' | 'phrases' | 'roleplay')}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-bold cursor-pointer transition-colors ${
                tab === t.id
                  ? 'bg-[#0F6B5E] text-white'
                  : 'bg-white border border-[#E8E1D5] text-[#4B5853] hover:border-[#0F6B5E]/40'
              }`}
            >
              <Icon className="h-4 w-4" />
              {t.label}
            </button>
          );
        })}
      </div>

      {tab === 'interview' && (
        <div className="space-y-6">
          {/* Interactive Self-Introduction Builder */}
          <section className="rounded-3xl bg-[#FEF3E6]/70 border border-[#D97724]/25 p-5 sm:p-6 space-y-4">
            <div>
              <h3 className="text-lg font-extrabold text-[#1C2421]">Build Your Interview Self-Introduction</h3>
              {tamil && (
                <p className="text-xs font-tamil text-[#9A4E11] mt-0.5">
                  உங்கள் விவரங்களை உள்ளிட்டு, உடனே கேட்டும் நகலெடுத்தும் பயிற்சி செய்யுங்கள்.
                </p>
              )}
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <label className="block text-xs font-bold text-[#4B5853]">
                Name
                <input
                  value={introName}
                  onChange={(e) => setIntroName(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[#E8E1D5] bg-white px-3 py-2 text-sm text-[#1C2421]"
                />
              </label>
              <label className="block text-xs font-bold text-[#4B5853]">
                Study / Role
                <input
                  value={introRole}
                  onChange={(e) => setIntroRole(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[#E8E1D5] bg-white px-3 py-2 text-sm text-[#1C2421]"
                />
              </label>
              <label className="block text-xs font-bold text-[#4B5853]">
                City
                <input
                  value={introCity}
                  onChange={(e) => setIntroCity(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[#E8E1D5] bg-white px-3 py-2 text-sm text-[#1C2421]"
                />
              </label>
              <label className="block text-xs font-bold text-[#4B5853] sm:col-span-1">
                Key Strength
                <input
                  value={introStrength}
                  onChange={(e) => setIntroStrength(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[#E8E1D5] bg-white px-3 py-2 text-sm text-[#1C2421]"
                />
              </label>
              <label className="block text-xs font-bold text-[#4B5853] sm:col-span-2">
                Short Career Goal
                <input
                  value={introGoal}
                  onChange={(e) => setIntroGoal(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[#E8E1D5] bg-white px-3 py-2 text-sm text-[#1C2421]"
                />
              </label>
            </div>

            <div className="rounded-2xl bg-white border border-[#E8E1D5] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-sm sm:text-base font-medium text-[#1C2421] leading-relaxed">{builtIntro}</p>
              <div className="flex items-center gap-2 shrink-0">
                <SpeakButton text={builtIntro} rate={rate} voiceName={voiceName} label="Listen" variant="solid" />
                <button
                  type="button"
                  onClick={() => copyText(builtIntro, 'intro')}
                  aria-label="Copy introduction"
                  className="inline-flex items-center gap-1 rounded-full border border-[#E8E1D5] bg-[#FAF7F2] px-3 py-2 text-xs font-bold text-[#4B5853] cursor-pointer"
                >
                  {copiedId === 'intro' ? <Check className="h-3.5 w-3.5 text-[#0F6B5E]" /> : <Copy className="h-3.5 w-3.5" />}
                  {copiedId === 'intro' ? 'Copied' : 'Copy'}
                </button>
              </div>
            </div>
          </section>

          {/* Interview Questions */}
          <div className="grid gap-4 lg:grid-cols-2">
            {INTERVIEW_QUESTIONS.map((item) => (
              <article key={item.id} className="rounded-3xl bg-white border border-[#E8E1D5] p-5 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-base font-extrabold text-[#1C2421]">{item.question}</h3>
                    {tamil && <p className="text-xs font-tamil text-[#0F6B5E] mt-0.5">{item.questionTa}</p>}
                  </div>
                  <SpeakButton text={item.sampleAnswer} rate={rate} voiceName={voiceName} label="Hear" />
                </div>

                <div className="rounded-xl bg-[#E6F3F0] px-3 py-2 text-xs">
                  <span className="font-bold text-[#0F6B5E]">Framework: </span>
                  <span className="text-[#1C2421]">{item.framework}</span>
                  {tamil && <p className="font-tamil text-[#4B5853] mt-0.5">{item.frameworkTa}</p>}
                </div>

                <p className="text-sm text-[#4B5853] leading-relaxed bg-[#FAF7F2] rounded-xl p-3 border border-[#E8E1D5]">
                  “{item.sampleAnswer}”
                </p>

                {tamil && <p className="text-xs font-tamil text-[#9A4E11]">குறிப்பு: {item.tipTa}</p>}
              </article>
            ))}
          </div>
        </div>
      )}

      {tab === 'phrases' && (
        <div className="grid gap-4 lg:grid-cols-2">
          {WORKPLACE_PHRASES.map((cat) => (
            <section key={cat.id} className="rounded-3xl bg-white border border-[#E8E1D5] p-5 space-y-3">
              <div>
                <h3 className="font-extrabold text-[#1C2421]">{cat.title}</h3>
                {tamil && <p className="text-xs font-tamil text-[#6E7B76]">{cat.titleTa}</p>}
              </div>
              <div className="space-y-2.5">
                {cat.phrases.map((p, idx) => {
                  const id = `${cat.id}-${idx}`;
                  return (
                    <div key={id} className="rounded-2xl bg-[#FAF7F2] border border-[#E8E1D5] p-3.5 space-y-1.5">
                      <span className="text-[11px] font-bold uppercase text-[#0F6B5E]">{p.situation}</span>
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-sm font-bold text-[#1C2421]">“{p.phrase}”</p>
                        <div className="flex items-center gap-1 shrink-0">
                          <SpeakButton text={p.phrase} rate={rate} voiceName={voiceName} variant="ghost" />
                          <button
                            type="button"
                            onClick={() => copyText(p.phrase, id)}
                            aria-label="Copy phrase"
                            className="p-1.5 rounded-full text-[#6E7B76] hover:bg-white cursor-pointer"
                          >
                            {copiedId === id ? <Check className="h-3.5 w-3.5 text-[#0F6B5E]" /> : <Copy className="h-3.5 w-3.5" />}
                          </button>
                        </div>
                      </div>
                      {tamil && <p className="text-xs font-tamil text-[#6E7B76]">{p.ta}</p>}
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      )}

      {tab === 'roleplay' && (
        <div className="grid gap-4 sm:grid-cols-2">
          {ROLEPLAY_SCENARIOS.map((sc) => (
            <div key={sc.id} className="rounded-3xl bg-white border border-[#E8E1D5] p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-[#E6F3F0] px-2.5 py-0.5 text-[11px] font-bold capitalize text-[#0F6B5E]">
                    AI plays: {sc.role}
                  </span>
                  <span className="text-[11px] font-semibold capitalize text-[#6E7B76]">{sc.level}</span>
                </div>
                <h3 className="text-lg font-extrabold text-[#1C2421] mt-2.5">{sc.title}</h3>
                {tamil && <p className="text-xs font-tamil text-[#0F6B5E] mt-0.5">{sc.titleTa}</p>}
                <p className="text-sm text-[#4B5853] mt-2 leading-relaxed">{sc.description}</p>
                {tamil && <p className="text-xs font-tamil text-[#6E7B76] mt-1">{sc.descriptionTa}</p>}
              </div>

              <button
                type="button"
                onClick={() => onLaunchAI({ topic: sc.topic, role: sc.role, level: sc.level })}
                className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-[#0F6B5E] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#0B5248] cursor-pointer"
              >
                <Mic className="h-4 w-4" />
                Start Role-Play
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
