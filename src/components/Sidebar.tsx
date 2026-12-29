import {
  BookOpen,
  ClipboardCheck,
  Map as MapIcon,
  RotateCcw,
  ShoppingBag,
  User,
} from 'lucide-react';
import { NavTab } from '../types';
import { PWAInstallButton } from './PWAInstallButton';

interface SidebarProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  mistakeCount: number;
}

const NAV_ITEMS: Array<{
  id: NavTab;
  label: string;
  mobileLabel: string;
  icon: typeof MapIcon;
  accent: string;
}> = [
  { id: 'learn', label: 'Nauka', mobileLabel: 'Nauka', icon: MapIcon, accent: '#58CC02' },
  { id: 'practice', label: 'Powtórki', mobileLabel: 'Powtórki', icon: RotateCcw, accent: '#FF4B4B' },
  { id: 'exam', label: 'Egzamin', mobileLabel: 'Egzamin', icon: ClipboardCheck, accent: '#1CB0F6' },
  { id: 'guide', label: 'Ściąga', mobileLabel: 'Ściąga', icon: BookOpen, accent: '#A55EEA' },
  { id: 'shop', label: 'Sklep', mobileLabel: 'Sklep', icon: ShoppingBag, accent: '#F59E0B' },
  { id: 'profile', label: 'Profil', mobileLabel: 'Profil', icon: User, accent: '#0D9488' },
];

export function Sidebar({ activeTab, onSelectTab, mistakeCount }: SidebarProps) {
  return (
    <>
      {/* Desktop Left Sidebar */}
      <aside className="hidden lg:flex flex-col w-[248px] shrink-0 sticky top-0 h-screen border-r-2 border-[#E5E7EB] bg-white px-4 py-6 z-20">
        <button
          type="button"
          onClick={() => onSelectTab('learn')}
          className="text-left px-3 mb-7 flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1CB0F6] rounded-xl"
        >
          <span
            className="font-display text-[29px] font-extrabold tracking-tight leading-none text-[#58CC02] whitespace-nowrap"
          >
            AdmiGo
          </span>
        </button>

        <nav className="flex flex-col gap-1.5" aria-label="Główna nawigacja">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`flex items-center gap-3.5 px-4 py-3 rounded-2xl border-2 text-[15px] font-bold tracking-wide transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1CB0F6] ${
                  active
                    ? 'bg-[#DDF4FF] border-[#84D8FF] text-[#1899D6]'
                    : 'bg-transparent border-transparent text-[#4B5563] hover:bg-[#F3F4F6]'
                }`}
              >
                <Icon
                  className="w-5 h-5 shrink-0"
                  style={{ color: active ? '#1899D6' : item.accent }}
                  strokeWidth={2.4}
                />
                <span className="truncate">{item.label}</span>
                {item.id === 'practice' && mistakeCount > 0 && (
                  <span className="ml-auto text-xs font-extrabold tabular-nums text-[#EA2B2B]">
                    {mistakeCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="mt-auto px-2 pt-4 border-t border-[#F3F4F6] flex flex-col gap-3">
          <PWAInstallButton fullWidth />
          <p className="text-xs font-semibold text-[#6B7280] leading-relaxed px-1">
            Kwalifikacja EKA.01 · Obsługa klienta w jednostkach administracji
          </p>
        </div>
      </aside>

      {/* Mobile Bottom Navigation Bar */}
      <nav
        aria-label="Nawigacja mobilna"
        className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white border-t-2 border-[#E5E7EB] px-1.5 py-1.5 flex items-center justify-around"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              className={`relative flex flex-col items-center justify-center min-w-[48px] min-h-[46px] px-2 py-1 rounded-xl border-2 transition-colors ${
                active
                  ? 'bg-[#DDF4FF] border-[#84D8FF] text-[#1899D6]'
                  : 'border-transparent text-[#6B7280]'
              }`}
            >
              <Icon
                className="w-5 h-5"
                style={{ color: active ? '#1899D6' : item.accent }}
                strokeWidth={2.4}
              />
              <span className="text-[11px] font-bold leading-tight mt-0.5 whitespace-nowrap">
                {item.mobileLabel}
              </span>
              {item.id === 'practice' && mistakeCount > 0 && (
                <span className="absolute -top-0.5 right-1 w-4 h-4 rounded-full bg-[#FF4B4B] text-white text-[10px] font-extrabold flex items-center justify-center tabular-nums">
                  {mistakeCount > 9 ? '9+' : mistakeCount}
                </span>
              )}
            </button>
          );
        })}
      </nav>
    </>
  );
}
