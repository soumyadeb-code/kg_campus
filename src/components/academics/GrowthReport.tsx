import { useState } from 'react';
import { ArrowLeft, TrendingUp, User } from 'lucide-react';
import { useCampus } from '../../context/CampusContext';

export function GrowthReport() {
  const { activeStudent, navigate, goBack } = useCampus();
  const [chartMode, setChartMode] = useState<'yearly' | 'subjects'>('yearly');
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const yearlyData = activeStudent.yearlyGrowth;
  const subjectData = activeStudent.subjectGrowth;

  // Histogram SVG metrics
  const histW = 340;
  const topPad = 24;
  const plotH = 120;
  const baseY = topPad + plotH;
  const leftPad = 32;
  const plotW = histW - leftPad - 8;
  const binW = plotW / yearlyData.length;
  const barW = Math.max(24, binW - 8);

  // Dual-bar comparison SVG metrics
  const colW = plotW / subjectData.length;
  const dualBarW = 14;
  const dualGap = 4;

  return (
    <div className="flex flex-col gap-4">
      {/* Contextual Header */}
      <header className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={goBack}
            aria-label="Back to Exam Results"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-variant transition-colors shrink-0"
          >
            <ArrowLeft className="w-5 h-5" aria-hidden="true" />
          </button>
          <div className="flex flex-col min-w-0">
            <h1 className="font-headline font-semibold text-xl sm:text-2xl text-light-on-surface dark:text-dark-on-surface truncate">
              Growth Report
            </h1>
            <span className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Academic {activeStudent.session}
            </span>
          </div>
        </div>
        <div className="w-10 h-10 rounded-xl bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container flex items-center justify-center shrink-0">
          <TrendingUp className="w-5 h-5" aria-hidden="true" />
        </div>
      </header>

      {/* Student Summary Card */}
      <section className="p-3.5 rounded-xl bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-full bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container flex items-center justify-center shrink-0">
            <User className="w-5 h-5" aria-hidden="true" />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="font-semibold text-sm text-light-on-surface dark:text-dark-on-surface truncate">
              {activeStudent.name}
            </span>
            <span className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums truncate">
              {activeStudent.className} · Section {activeStudent.section} · Roll No. {activeStudent.rollNo}
            </span>
          </div>
        </div>
        <span className="text-xs font-semibold text-light-on-primary-container dark:text-dark-primary shrink-0">
          Active
        </span>
      </section>

      {/* Page Tabs: Exam Results | Growth Report */}
      <div
        role="tablist"
        aria-label="Result sections"
        className="p-1 rounded-xl bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline grid grid-cols-2 gap-1"
      >
        <button
          type="button"
          role="tab"
          aria-selected="false"
          onClick={() => navigate('results')}
          className="py-2.5 rounded-lg text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface text-xs font-semibold transition-colors"
        >
          Exam Results
        </button>
        <button
          type="button"
          role="tab"
          aria-selected="true"
          className="py-2.5 rounded-lg bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-xs font-semibold transition-colors"
        >
          Growth Report
        </button>
      </div>

      {/* Year-wise Growth Summary Card */}
      <section className="p-4 sm:p-5 rounded-xl bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline flex flex-col gap-4">
        <div className="flex items-start justify-between gap-2">
          <div className="flex flex-col gap-0.5 min-w-0">
            <h2 className="font-headline font-semibold text-base text-light-on-surface dark:text-dark-on-surface">
              Year-wise Growth
            </h2>
            <p className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {yearlyData[0].year} → {yearlyData[yearlyData.length - 1].year}, showing average marks for each year.
            </p>
          </div>
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-light-on-primary-container dark:text-dark-primary tabular-nums shrink-0">
            <TrendingUp className="w-4 h-4" aria-hidden="true" />
            {activeStudent.growthHeadline}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="p-3.5 rounded-xl bg-light-background dark:bg-dark-background border border-light-outline dark:border-dark-outline flex flex-col gap-1">
            <span className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {activeStudent.prevClassLabel}
            </span>
            <span className="font-headline font-bold text-xl text-light-on-surface dark:text-dark-on-surface tabular-nums">
              {activeStudent.prevPct}
            </span>
            <span className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
              {activeStudent.prevScoreText}
            </span>
          </div>
          <div className="p-3.5 rounded-xl bg-light-primary-container dark:bg-dark-primary-container flex flex-col gap-1">
            <span className="text-xs text-light-on-primary-container dark:text-dark-on-primary-container">
              {activeStudent.currClassLabel}
            </span>
            <span className="font-headline font-bold text-xl text-light-on-primary-container dark:text-dark-on-primary-container tabular-nums">
              {activeStudent.currPct}
            </span>
            <span className="text-xs text-light-on-primary-container dark:text-dark-on-primary-container tabular-nums">
              {activeStudent.currScoreText}
            </span>
          </div>
        </div>
      </section>

      {/* Chart + Breakdown Split on Desktop */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Interactive Chart Card */}
        <section className="lg:col-span-7 p-4 sm:p-5 rounded-xl bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-semibold text-sm text-light-on-surface dark:text-dark-on-surface">
              {chartMode === 'yearly' ? 'Average Marks Histogram' : 'Subject Growth Graph'}
            </h3>
            <div className="inline-flex items-center gap-1 p-0.5 rounded-lg bg-light-background dark:bg-dark-background border border-light-outline dark:border-dark-outline">
              <button
                type="button"
                onClick={() => {
                  setChartMode('yearly');
                  setHoveredIdx(null);
                }}
                className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-colors ${
                  chartMode === 'yearly'
                    ? 'bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface shadow-sm'
                    : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
                }`}
              >
                Yearly Trend
              </button>
              <button
                type="button"
                onClick={() => {
                  setChartMode('subjects');
                  setHoveredIdx(null);
                }}
                className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-colors ${
                  chartMode === 'subjects'
                    ? 'bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface shadow-sm'
                    : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
                }`}
              >
                By Subject
              </button>
            </div>
          </div>

          {chartMode === 'yearly' ? (
            <svg
              viewBox={`0 0 ${histW} ${baseY + 36}`}
              className="w-full h-auto block"
              role="img"
              aria-label="Average marks histogram across academic years"
            >
              {[0, 50, 100].map((tick) => {
                const y = baseY - (tick / 100) * plotH;
                return (
                  <g key={tick}>
                    <line
                      x1={leftPad}
                      y1={y}
                      x2={histW - 6}
                      y2={y}
                      className="stroke-light-outline dark:stroke-dark-outline"
                      strokeWidth="1"
                    />
                    <text
                      x={leftPad - 6}
                      y={y + 3.5}
                      textAnchor="end"
                      className="fill-light-on-surface-variant dark:fill-dark-on-surface-variant"
                      fontSize="10"
                      fontFamily="Plus Jakarta Sans, sans-serif"
                    >
                      {tick}
                    </text>
                  </g>
                );
              })}

              {yearlyData.map((d, idx) => {
                const h = (d.avg / 100) * plotH;
                const x = leftPad + idx * binW + (binW - barW) / 2;
                const y = baseY - h;
                const isLast = idx === yearlyData.length - 1;
                const isActive = hoveredIdx === idx || (hoveredIdx === null && isLast);
                return (
                  <g
                    key={d.year}
                    onMouseEnter={() => setHoveredIdx(idx)}
                    onMouseLeave={() => setHoveredIdx(null)}
                    onClick={() => setHoveredIdx(idx)}
                    className="cursor-pointer"
                  >
                    <rect
                      x={x}
                      y={topPad}
                      width={barW}
                      height={plotH}
                      rx="6"
                      className="fill-light-background dark:fill-dark-background"
                    />
                    <rect
                      x={x}
                      y={y}
                      width={barW}
                      height={h}
                      rx="6"
                      fill={isActive ? '#00875A' : '#86EFAC'}
                      className="transition-all duration-200"
                    />
                    <text
                      x={x + barW / 2}
                      y={y - 6}
                      textAnchor="middle"
                      className="fill-light-on-surface dark:fill-dark-on-surface"
                      fontSize="10"
                      fontWeight="600"
                      fontFamily="Poppins, sans-serif"
                    >
                      {d.avg.toFixed(1)}%
                    </text>
                    <text
                      x={x + barW / 2}
                      y={baseY + 16}
                      textAnchor="middle"
                      className="fill-light-on-surface dark:fill-dark-on-surface"
                      fontSize="11"
                      fontWeight="600"
                      fontFamily="Plus Jakarta Sans, sans-serif"
                    >
                      {d.year}
                    </text>
                    <text
                      x={x + barW / 2}
                      y={baseY + 29}
                      textAnchor="middle"
                      className="fill-light-on-surface-variant dark:fill-dark-on-surface-variant"
                      fontSize="9"
                      fontFamily="Plus Jakarta Sans, sans-serif"
                    >
                      {d.cls}
                    </text>
                  </g>
                );
              })}
            </svg>
          ) : (
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-end gap-4 text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-sm bg-slate-400 inline-block" aria-hidden="true" />
                  Previous Year
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-sm bg-light-primary inline-block" aria-hidden="true" />
                  Current Year
                </span>
              </div>
              <svg
                viewBox={`0 0 ${histW} ${baseY + 28}`}
                className="w-full h-auto block"
                role="img"
                aria-label="Subject-wise comparison between previous and current year"
              >
                {[0, 50, 100].map((val) => {
                  const y = baseY - (val / 100) * plotH;
                  return (
                    <g key={val}>
                      <line
                        x1={leftPad}
                        y1={y}
                        x2={histW - 6}
                        y2={y}
                        className="stroke-light-outline dark:stroke-dark-outline"
                        strokeWidth="1"
                      />
                      <text
                        x={leftPad - 6}
                        y={y + 3.5}
                        textAnchor="end"
                        className="fill-light-on-surface-variant dark:fill-dark-on-surface-variant"
                        fontSize="10"
                        fontFamily="Plus Jakarta Sans, sans-serif"
                      >
                        {val}
                      </text>
                    </g>
                  );
                })}

                {subjectData.map((d, idx) => {
                  const cx = leftPad + idx * colW + colW / 2;
                  const prevX = cx - dualBarW - dualGap / 2;
                  const currX = cx + dualGap / 2;
                  const prevH = (d.prev / 100) * plotH;
                  const currH = (d.curr / 100) * plotH;
                  return (
                    <g key={d.name}>
                      <rect
                        x={prevX}
                        y={baseY - prevH}
                        width={dualBarW}
                        height={prevH}
                        rx="4"
                        fill="#94A3B8"
                      />
                      <rect
                        x={currX}
                        y={baseY - currH}
                        width={dualBarW}
                        height={currH}
                        rx="4"
                        fill="#00875A"
                      />
                      <text
                        x={prevX + dualBarW / 2}
                        y={baseY - prevH - 5}
                        textAnchor="middle"
                        className="fill-light-on-surface-variant dark:fill-dark-on-surface-variant"
                        fontSize="9"
                        fontWeight="500"
                      >
                        {d.prev}
                      </text>
                      <text
                        x={currX + dualBarW / 2}
                        y={baseY - currH - 5}
                        textAnchor="middle"
                        className="fill-light-on-surface dark:fill-dark-on-surface"
                        fontSize="10"
                        fontWeight="600"
                        fontFamily="Poppins, sans-serif"
                      >
                        {d.curr}
                      </text>
                      <text
                        x={cx}
                        y={baseY + 18}
                        textAnchor="middle"
                        className="fill-light-on-surface-variant dark:fill-dark-on-surface-variant"
                        fontSize="11"
                        fontWeight="600"
                      >
                        {d.short}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          )}
        </section>

        {/* Breakdown List */}
        <section className="lg:col-span-5 p-4 sm:p-5 rounded-xl bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline flex flex-col gap-3">
          <h3 className="font-semibold text-sm text-light-on-surface dark:text-dark-on-surface">
            {chartMode === 'yearly' ? 'Yearly Breakdown' : 'Subject-wise Improvement'}
          </h3>
          {chartMode === 'yearly' ? (
            <div className="flex flex-col divide-y divide-light-outline dark:divide-dark-outline">
              {[...yearlyData].reverse().map((d) => (
                <div key={d.year} className="flex items-center justify-between py-2.5 gap-2">
                  <div className="flex flex-col">
                    <span className="text-sm font-semibold text-light-on-surface dark:text-dark-on-surface tabular-nums">
                      {d.year} · {d.cls}
                    </span>
                    <span className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                      Total: {d.total} / {d.max}
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5 shrink-0">
                    <span className="font-headline font-semibold text-sm text-light-on-surface dark:text-dark-on-surface tabular-nums">
                      {d.avg.toFixed(1)}%
                    </span>
                    <span
                      className={`text-xs font-semibold tabular-nums ${
                        d.delta === 'Base'
                          ? 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
                          : 'text-light-on-primary-container dark:text-dark-primary'
                      }`}
                    >
                      {d.delta}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col divide-y divide-light-outline dark:divide-dark-outline">
              {subjectData.map((d) => (
                <div key={d.name} className="flex items-center justify-between py-2.5 gap-2">
                  <span className="text-sm text-light-on-surface dark:text-dark-on-surface">
                    {d.name}
                  </span>
                  <div className="flex items-center gap-2.5 shrink-0 tabular-nums">
                    <span className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {d.prev} → {d.curr}
                    </span>
                    <span className="text-xs font-semibold text-light-on-primary-container dark:text-dark-primary">
                      +{d.curr - d.prev}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
