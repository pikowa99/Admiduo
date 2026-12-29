import { useMemo, useState } from 'react';
import { Lightbulb, Search } from 'lucide-react';
import { UNITS } from '../data/eka01Data';

export function CheatSheetView() {
  const [selectedUnitId, setSelectedUnitId] = useState<string>(UNITS[1].id); // Open KPA first as most popular
  const [query, setQuery] = useState('');

  const trimmed = query.trim().toLowerCase();

  const matchingUnits = useMemo(() => {
    if (!trimmed) return UNITS.filter((u) => u.id === selectedUnitId);
    return UNITS.map((u) => ({
      ...u,
      guideSections: u.guideSections.filter((s) => {
        const hay = [
          u.title,
          s.title,
          s.summary,
          s.tip ?? '',
          ...(s.bullets ?? []),
          ...(s.rows?.map((r) => `${r.label} ${r.value} ${r.note ?? ''}`) ?? []),
        ]
          .join(' ')
          .toLowerCase();
        return hay.includes(trimmed);
      }),
    })).filter((u) => u.guideSections.length > 0);
  }, [trimmed, selectedUnitId]);

  return (
    <div className="w-full max-w-[780px] mx-auto px-4 py-6 pb-28 lg:pb-16 flex flex-col gap-6">
      <header>
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#1F2937]">
          Ściąga EKA.01
        </h1>
        <p className="text-sm text-[#6B7280] mt-1">
          Szybka powtórka najważniejszych terminów, kategorii archiwalnych, akt osobowych i przepisów.
        </p>
      </header>

      {/* Search bar */}
      <div className="relative">
        <Search className="w-4 h-4 text-[#9CA3AF] absolute left-4 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Szukaj np. „14 dni”, „część E”, „RODO”, „kat. Bc”..."
          className="w-full pl-11 pr-4 py-3 rounded-2xl border-2 border-[#E5E7EB] bg-white text-sm font-semibold text-[#1F2937] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#1CB0F6]"
        />
      </div>

      {/* Unit Tabs (hidden while searching across all) */}
      {!trimmed && (
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {UNITS.map((unit) => {
            const active = selectedUnitId === unit.id;
            return (
              <button
                key={unit.id}
                type="button"
                onClick={() => setSelectedUnitId(unit.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition-colors border-2 ${
                  active
                    ? 'text-white border-transparent'
                    : 'bg-white border-[#E5E7EB] text-[#4B5563] hover:bg-[#F3F4F6]'
                }`}
                style={active ? { backgroundColor: unit.color.primary } : undefined}
              >
                {unit.number}. {unit.shortTitle}
              </button>
            );
          })}
        </div>
      )}

      {matchingUnits.length === 0 ? (
        <div className="rounded-3xl border-2 border-[#E5E7EB] bg-[#F9FAFB] p-8 text-center">
          <p className="font-display font-bold text-[#1F2937]">Brak wyników dla „{query}”</p>
          <p className="text-sm text-[#6B7280] mt-1">
            Spróbuj wpisać krótsze hasło, np. „KPA”, „BHP” lub „odwołanie”.
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-6">
          {matchingUnits.map((unit) => (
            <section
              key={unit.id}
              className="rounded-3xl border-2 border-[#E5E7EB] bg-white overflow-hidden"
            >
              <div
                className="px-6 py-4 text-white"
                style={{ backgroundColor: unit.color.primary }}
              >
                <p className="text-xs font-bold opacity-90">Dział {unit.number}</p>
                <h2 className="font-display text-xl font-extrabold">{unit.title}</h2>
              </div>

              <div className="p-6 flex flex-col gap-6">
                {unit.guideSections.map((section, sIdx) => (
                  <div key={sIdx} className="flex flex-col gap-3">
                    <div>
                      <h3 className="font-display text-lg font-bold text-[#1F2937]">
                        {section.title}
                      </h3>
                      <p className="text-sm text-[#4B5563] mt-0.5 leading-relaxed">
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
                                    <div className="text-xs text-[#6B7280] mt-0.5">
                                      {row.note}
                                    </div>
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
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
