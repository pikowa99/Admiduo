import { Lightbulb, X } from 'lucide-react';
import { Unit } from '../types';

interface GuidebookModalProps {
  unit: Unit;
  onClose: () => void;
}

export function GuidebookModal({ unit, onClose }: GuidebookModalProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Przewodnik: ${unit.title}`}
    >
      <div
        className="w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-3xl bg-white border-2 border-[#E5E7EB] animate-duo-pop"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="sticky top-0 z-10 px-6 py-5 flex items-start justify-between gap-4 text-white"
          style={{ backgroundColor: unit.color.primary }}
        >
          <div>
            <p className="text-xs font-bold opacity-90">
              Dział {unit.number} · Przewodnik egzaminacyjny
            </p>
            <h2 className="font-display text-2xl font-extrabold leading-tight mt-0.5">
              {unit.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Zamknij przewodnik"
            className="p-2 rounded-xl bg-white/20 hover:bg-white/30 transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 flex flex-col gap-6">
          {unit.guideSections.map((section, idx) => (
            <div key={idx} className="flex flex-col gap-3">
              <div>
                <h3 className="font-display text-lg font-bold text-[#1F2937]">
                  {section.title}
                </h3>
                <p className="text-sm text-[#4B5563] mt-1 leading-relaxed">
                  {section.summary}
                </p>
              </div>

              {section.rows && (
                <div className="overflow-x-auto rounded-2xl border-2 border-[#E5E7EB]">
                  <table className="w-full text-left border-collapse text-sm">
                    <tbody>
                      {section.rows.map((row, rIdx) => (
                        <tr
                          key={rIdx}
                          className={rIdx > 0 ? 'border-t border-[#E5E7EB]' : ''}
                        >
                          <td className="px-4 py-3 font-bold text-[#1F2937] bg-[#F9FAFB] align-top whitespace-nowrap">
                            {row.label}
                          </td>
                          <td className="px-4 py-3 text-[#374151] align-top">
                            <div className="font-semibold">{row.value}</div>
                            {row.note && (
                              <div className="text-xs text-[#6B7280] mt-0.5">{row.note}</div>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {section.bullets && (
                <ul className="flex flex-col gap-2 pl-1">
                  {section.bullets.map((b, bIdx) => (
                    <li
                      key={bIdx}
                      className="text-sm text-[#374151] leading-relaxed flex items-start gap-2.5"
                    >
                      <span
                        className="mt-2 w-1.5 h-1.5 rounded-full shrink-0"
                        style={{ backgroundColor: unit.color.primary }}
                        aria-hidden="true"
                      />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}

              {section.tip && (
                <div
                  className="rounded-2xl px-4 py-3 flex items-start gap-3 text-sm font-medium"
                  style={{ backgroundColor: unit.color.soft, color: unit.color.text }}
                >
                  <Lightbulb className="w-4 h-4 mt-0.5 shrink-0" />
                  <span>{section.tip}</span>
                </div>
              )}
            </div>
          ))}

          <div className="pt-2 flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className="btn-tactile px-6 py-2.5 rounded-2xl text-white font-display font-bold text-[15px] border-b-4"
              style={{
                backgroundColor: unit.color.primary,
                borderBottomColor: unit.color.dark,
              }}
            >
              Wszystko jasne
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
