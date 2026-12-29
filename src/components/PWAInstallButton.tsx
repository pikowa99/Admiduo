import { useState } from 'react';
import { Download, Share, WifiOff, X } from 'lucide-react';
import { useOnlineStatus, usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  compact?: boolean;
  fullWidth?: boolean;
}

export function PWAInstallButton({
  compact = false,
  fullWidth = false,
}: PWAInstallButtonProps) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  const handleClick = () => {
    if (isInstallable) {
      install();
    } else {
      setShowGuide(true);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        className={`btn-tactile inline-flex items-center justify-center gap-2 rounded-2xl border-b-4 bg-[#58CC02] hover:bg-[#4FBB00] border-[#46A302] text-white font-display font-bold whitespace-nowrap ${
          compact ? 'px-3 py-1.5 text-xs' : 'px-4 py-2.5 text-sm'
        } ${fullWidth ? 'w-full' : ''}`}
      >
        <Download className="w-4 h-4 shrink-0" strokeWidth={2.5} />
        <span>Pobierz aplikację</span>
      </button>

      {showGuide && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/45 p-4"
          onClick={() => setShowGuide(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Instalacja aplikacji AdmiGo"
        >
          <div
            className="w-full max-w-sm rounded-3xl bg-white border-2 border-[#E5E7EB] p-6 animate-duo-pop"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 mb-3">
              <h3 className="font-display text-xl font-extrabold text-[#1F2937]">
                Zainstaluj AdmiGo
              </h3>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                aria-label="Zamknij instrukcję"
                className="p-1 rounded-lg text-[#9CA3AF] hover:bg-[#F3F4F6]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {isIOS ? (
              <ol className="text-sm text-[#374151] flex flex-col gap-2.5 leading-relaxed">
                <li>
                  1. Otwórz stronę w przeglądarce <strong>Safari</strong>.
                </li>
                <li className="flex items-center gap-1.5 flex-wrap">
                  2. Kliknij ikonę <strong>Udostępnij</strong>
                  <Share className="w-4 h-4 text-[#1899D6] inline" /> na dolnym pasku.
                </li>
                <li>
                  3. Wybierz <strong>Do ekranu początkowego</strong> i potwierdź.
                </li>
              </ol>
            ) : (
              <ol className="text-sm text-[#374151] flex flex-col gap-2.5 leading-relaxed">
                <li>
                  1. W <strong>Chrome / Edge</strong> kliknij ikonę instalacji w pasku adresu lub menu przeglądarki (trzy kropki).
                </li>
                <li>
                  2. Wybierz <strong>Zainstaluj aplikację</strong> (lub <strong>Dodaj do ekranu głównego</strong> na telefonie).
                </li>
                <li>
                  3. Aplikacja będzie działać jak natywna ikona — również bez internetu!
                </li>
              </ol>
            )}

            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="btn-tactile mt-5 w-full py-2.5 rounded-2xl bg-[#1CB0F6] border-b-4 border-[#1899D6] text-white font-display font-bold text-sm"
            >
              Rozumiem
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export function OfflineIndicator() {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div className="fixed bottom-20 lg:bottom-5 left-4 z-50 flex items-center gap-2 rounded-2xl bg-[#F59E0B] border-b-4 border-[#D97706] px-4 py-2 text-xs font-bold text-white shadow-lg">
      <WifiOff className="w-4 h-4 shrink-0" />
      <span>Tryb offline — możesz dalej się uczyć</span>
    </div>
  );
}
