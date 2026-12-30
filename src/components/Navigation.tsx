import React from 'react';
import {
  Home,
  BookOpenCheck,
  Mic,
  BookOpen,
  Languages,
  Briefcase,
  CalendarCheck,
  Settings,
  Flame,
  Menu,
  X,
} from 'lucide-react';
import { PageId } from '../types';

export interface NavItem {
  id: PageId;
  label: string;
  labelTa: string;
  icon: React.ComponentType<{ className?: string }>;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Dashboard', labelTa: 'முகப்பு', icon: Home },
  { id: 'path', label: 'Learning Path', labelTa: 'பாடத் தொகுப்பு', icon: BookOpenCheck },
  { id: 'speak', label: 'Speak with AI', labelTa: 'AI பேச்சுப் பயிற்சி', icon: Mic },
  { id: 'grammar', label: 'Grammar Library', labelTa: 'இலக்கணக் களஞ்சியம்', icon: BookOpen },
  { id: 'vocabulary', label: 'Vocabulary', labelTa: 'வார்த்தைகள் & கார்டுகள்', icon: Languages },
  { id: 'planner', label: 'Task Planner', labelTa: 'பயிற்சித் திட்டம்', icon: CalendarCheck },
  { id: 'career', label: 'Work & Interview', labelTa: 'பணி & நேர்காணல்', icon: Briefcase },
  { id: 'settings', label: 'Profile & Settings', labelTa: 'சுயவிவரம் & அமைப்பு', icon: Settings },
];

interface SidebarProps {
  currentPage: PageId;
  tamilSupport: boolean;
  streakDays: number;
  onNavigate: (page: PageId) => void;
  onToggleTamil: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentPage,
  tamilSupport,
  streakDays,
  onNavigate,
  onToggleTamil,
  mobileOpen,
  onCloseMobile,
}) => {
  const effectivePage: PageId = currentPage === 'lesson-detail' ? 'path' : currentPage;

  const navContent = (
    <div className="flex h-full flex-col bg-white border-r border-[#E8E1D5]">
      <div className="flex items-center justify-between px-5 pt-5 pb-4">
        <button
          type="button"
          onClick={() => {
            onNavigate('home');
            onCloseMobile();
          }}
          className="flex items-center gap-2.5 text-left cursor-pointer rounded-xl focus-visible:outline-2"
        >
          <div className="h-10 w-10 rounded-2xl bg-[#0F6B5E] text-white flex items-center justify-center font-extrabold text-lg shadow-xs">
            S
          </div>
          <div>
            <p className="font-extrabold text-[15px] tracking-tight text-[#1C2421] leading-tight">
              SpeakStep <span className="text-[#0F6B5E]">English</span>
            </p>
            {tamilSupport && <p className="text-[11px] font-tamil text-[#6E7B76]">எளிய தமிழ் வழிகாட்டி</p>}
          </div>
        </button>
        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Close navigation menu"
          className="lg:hidden rounded-xl p-2 text-[#4B5853] hover:bg-[#F3EDE2] cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Prominent Start Speaking Button */}
      <div className="px-4 pb-3">
        <button
          type="button"
          onClick={() => {
            onNavigate('speak');
            onCloseMobile();
          }}
          className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-[#0F6B5E] px-4 py-3 text-sm font-bold text-white shadow-sm hover:bg-[#0B5248] transition-all cursor-pointer"
        >
          <Mic className="h-4 w-4" />
          Start speaking
        </button>
      </div>

      <nav aria-label="Main navigation" className="flex-1 overflow-y-auto px-3 py-2 space-y-1">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = effectivePage === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onNavigate(item.id);
                onCloseMobile();
              }}
              aria-current={active ? 'page' : undefined}
              className={`w-full flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-left transition-colors cursor-pointer ${
                active
                  ? 'bg-[#E6F3F0] text-[#0F6B5E] font-bold'
                  : 'text-[#4B5853] hover:bg-[#FAF7F2] hover:text-[#1C2421] font-medium'
              }`}
            >
              <Icon className={`h-[18px] w-[18px] shrink-0 ${active ? 'text-[#0F6B5E]' : 'text-[#6E7B76]'}`} />
              <span className="truncate text-sm">
                {item.label}
                {tamilSupport && (
                  <span className={`block text-[11px] font-tamil leading-tight ${active ? 'text-[#0F6B5E]/80' : 'text-[#6E7B76]'}`}>
                    {item.labelTa}
                  </span>
                )}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Bottom Real Streak + Language Switch */}
      <div className="p-4 border-t border-[#E8E1D5] space-y-2.5 bg-[#FAF7F2]/60">
        <div className="flex items-center justify-between rounded-xl bg-[#FEF3E6] border border-[#D97724]/20 px-3 py-2">
          <div className="flex items-center gap-2">
            <Flame className={`h-4 w-4 ${streakDays > 0 ? 'text-[#D97724]' : 'text-[#9AA5A0]'}`} />
            <span className="text-xs font-bold text-[#9A4E11]">
              {streakDays > 0 ? `${streakDays} day streak` : 'No streak yet'}
            </span>
          </div>
          <span className="text-[11px] text-[#9A4E11]/80 font-medium">
            {streakDays > 0 ? 'Active' : 'Start today'}
          </span>
        </div>

        <button
          type="button"
          onClick={onToggleTamil}
          aria-pressed={tamilSupport}
          className="w-full flex items-center justify-between rounded-xl border border-[#E8E1D5] bg-white px-3 py-2.5 text-xs font-semibold text-[#1C2421] hover:border-[#0F6B5E]/40 transition-colors cursor-pointer"
        >
          <span>{tamilSupport ? 'தமிழ் + English' : 'English Only'}</span>
          <span
            className={`inline-flex h-5 w-9 items-center rounded-full p-0.5 transition-colors ${
              tamilSupport ? 'bg-[#0F6B5E]' : 'bg-[#D9D1C3]'
            }`}
          >
            <span
              className={`h-4 w-4 rounded-full bg-white shadow-xs transition-transform ${
                tamilSupport ? 'translate-x-4' : 'translate-x-0'
              }`}
            />
          </span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:block lg:w-64 lg:shrink-0 lg:sticky lg:top-0 lg:h-screen no-print">
        {navContent}
      </aside>
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex no-print">
          <div className="fixed inset-0 bg-[#1C2421]/45 backdrop-blur-xs" onClick={onCloseMobile} />
          <div className="relative z-10 w-72 max-w-[85vw] h-full shadow-xl">{navContent}</div>
        </div>
      )}
    </>
  );
};

interface TopBarProps {
  currentPage: PageId;
  tamilSupport: boolean;
  level: string;
  streakDays: number;
  onOpenMobileMenu: () => void;
  onToggleTamil: () => void;
  onStartSpeaking: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  currentPage,
  tamilSupport,
  level,
  streakDays,
  onOpenMobileMenu,
  onToggleTamil,
  onStartSpeaking,
}) => {
  const activeItem =
    currentPage === 'lesson-detail'
      ? { label: 'Lesson Detail', labelTa: 'பாட விவரம்' }
      : NAV_ITEMS.find((n) => n.id === currentPage);

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between gap-3 bg-[#FAF7F2]/90 backdrop-blur-md border-b border-[#E8E1D5] px-4 sm:px-6 h-16 no-print">
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
          className="lg:hidden rounded-xl border border-[#E8E1D5] bg-white p-2 text-[#1C2421] hover:bg-[#F3EDE2] cursor-pointer"
        >
          <Menu className="h-5 w-5" />
        </button>
        <div className="min-w-0">
          <h1 className="text-base sm:text-lg font-extrabold tracking-tight text-[#1C2421] truncate">
            {activeItem?.label}
          </h1>
          {tamilSupport && activeItem && (
            <p className="hidden sm:block text-[11px] font-tamil text-[#6E7B76] leading-none mt-0.5 truncate">
              {activeItem.labelTa}
            </p>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <span className="hidden md:inline-flex items-center rounded-full bg-white border border-[#E8E1D5] px-3 py-1.5 text-xs font-semibold capitalize text-[#4B5853]">
          {level}
        </span>

        <button
          type="button"
          onClick={onToggleTamil}
          aria-label="Toggle Tamil language support"
          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
            tamilSupport
              ? 'bg-[#E6F3F0] border-[#0F6B5E]/25 text-[#0F6B5E]'
              : 'bg-white border-[#E8E1D5] text-[#4B5853] hover:border-[#0F6B5E]/40'
          }`}
        >
          <span>{tamilSupport ? 'தமிழ் ON' : 'EN Only'}</span>
        </button>

        {streakDays > 0 && (
          <span className="sm:hidden inline-flex items-center gap-1 rounded-full bg-[#FEF3E6] px-2.5 py-1.5 text-xs font-bold text-[#9A4E11]">
            <Flame className="h-3.5 w-3.5 text-[#D97724]" />
            {streakDays}
          </span>
        )}

        {currentPage !== 'speak' && (
          <button
            type="button"
            onClick={onStartSpeaking}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#0F6B5E] px-4 py-2 text-xs font-bold text-white hover:bg-[#0B5248] transition-colors cursor-pointer shadow-xs"
          >
            <Mic className="h-3.5 w-3.5" />
            Start speaking
          </button>
        )}
      </div>
    </header>
  );
};

interface MobileBottomNavProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({ currentPage, onNavigate }) => {
  const effectivePage: PageId = currentPage === 'lesson-detail' ? 'path' : currentPage;
  const items: { id: PageId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'path', label: 'Lessons', icon: BookOpenCheck },
    { id: 'speak', label: 'Speak', icon: Mic },
    { id: 'vocabulary', label: 'Words', icon: Languages },
    { id: 'planner', label: 'Tasks', icon: CalendarCheck },
  ];

  return (
    <nav
      aria-label="Mobile quick navigation"
      className="fixed bottom-0 inset-x-0 z-30 lg:hidden bg-white/95 backdrop-blur-md border-t border-[#E8E1D5] px-2 py-1.5 no-print"
    >
      <div className="grid grid-cols-5 gap-1">
        {items.map((item) => {
          const Icon = item.icon;
          const active = effectivePage === item.id;
          const isSpeak = item.id === 'speak';
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              aria-current={active ? 'page' : undefined}
              className={`flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 min-h-[48px] text-[11px] font-semibold transition-colors cursor-pointer ${
                isSpeak
                  ? active
                    ? 'bg-[#0F6B5E] text-white'
                    : 'bg-[#E6F3F0] text-[#0F6B5E]'
                  : active
                    ? 'text-[#0F6B5E] font-bold'
                    : 'text-[#6E7B76]'
              }`}
            >
              <Icon className="h-[18px] w-[18px]" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
