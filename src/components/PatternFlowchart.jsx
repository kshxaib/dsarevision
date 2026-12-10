import { useId } from 'react';

function DownArrow({ label, tone = 'neutral' }) {
  const pillStyle =
    tone === 'yes'
      ? 'bg-background text-emerald-400 border-border'
      : tone === 'no'
      ? 'bg-background text-rose-400 border-border'
      : 'bg-background text-muted-foreground border-border';

  return (
    <div className="flex flex-col items-center my-0.5">
      <div className="w-px h-2.5 bg-border" />
      {label && (
        <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded-full border whitespace-nowrap ${pillStyle}`}>
          {label}
        </span>
      )}
      <div className="w-px h-2 bg-border" />
      <svg className="w-2.5 h-1.5 text-muted-foreground -mt-0.5" viewBox="0 0 12 8" fill="currentColor">
        <path d="M6 8L0 0h12L6 8z" />
      </svg>
    </div>
  );
}

function SplitArrows({
  leftLabel,
  rightLabel,
  leftTone = 'yes',
  rightTone = 'no',
  leftX = 50,
  rightX = 150,
}) {
  const arrowId = useId();
  const toneClass = (tone) =>
    tone === 'yes'
      ? 'bg-background text-emerald-400 border-border'
      : tone === 'no'
      ? 'bg-background text-rose-400 border-border'
      : 'bg-background text-muted-foreground border-border';

  return (
    <div className="w-full relative my-0.5">
      <svg className="w-full h-7 text-border" viewBox="0 0 200 28" preserveAspectRatio="none" fill="none">
        <defs>
          <marker id={arrowId} markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 Z" fill="currentColor" />
          </marker>
        </defs>
        <path
          d={`M100 0 V9 H${leftX} V24`}
          stroke="currentColor"
          strokeWidth="1.5"
          markerEnd={`url(#${arrowId})`}
        />
        <path
          d={`M100 0 V9 H${rightX} V24`}
          stroke="currentColor"
          strokeWidth="1.5"
          markerEnd={`url(#${arrowId})`}
        />
      </svg>
      <div className="w-full relative h-4 -mt-5 mb-1 pointer-events-none">
        <span
          style={{ left: `${(leftX / 200) * 100}%` }}
          className={`absolute top-0 -translate-x-1/2 text-[9px] font-mono px-1.5 py-0.5 rounded-full border whitespace-nowrap ${toneClass(leftTone)}`}
        >
          {leftLabel}
        </span>
        <span
          style={{ left: `${(rightX / 200) * 100}%` }}
          className={`absolute top-0 -translate-x-1/2 text-[9px] font-mono px-1.5 py-0.5 rounded-full border whitespace-nowrap ${toneClass(rightTone)}`}
        >
          {rightLabel}
        </span>
      </div>
    </div>
  );
}

function PatternBox({ title, problems, patternId, onSelectPattern }) {
  return (
    <button
      type="button"
      onClick={() => patternId && onSelectPattern && onSelectPattern(patternId)}
      className="w-full text-left rounded-lg border border-border bg-card hover:border-foreground/30 transition-colors p-2 cursor-pointer"
    >
      <div className="text-[11px] font-semibold text-foreground leading-snug">{title}</div>
      <div className="mt-1.5 flex flex-wrap gap-1">
        {problems.map((num) => (
          <span
            key={num}
            className="text-[10px] font-mono px-1 py-0.5 rounded bg-background border border-border text-muted-foreground leading-none"
          >
            {num}
          </span>
        ))}
      </div>
    </button>
  );
}

export default function PatternFlowchart({ onSelectPattern }) {
  return (
    <div className="max-w-[1380px] mx-auto py-1">
      <div className="rounded-xl border border-border bg-card p-3 sm:p-4 overflow-x-auto">
        <div className="min-w-[980px]">
          {/* Root Node */}
          <div className="flex justify-center">
            <div className="px-4 py-1.5 rounded-lg border border-amber-accent/70 bg-background font-bold text-xs tracking-wide">
              New Problem
            </div>
          </div>

          {/* 3-way Root Split Arrows aligned to col-span-7 (350), col-span-3 (850), col-span-2 (1100) */}
          <svg className="w-full h-8 text-border" viewBox="0 0 1200 32" preserveAspectRatio="none" fill="none">
            <defs>
              <marker id="root-arrow" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
                <path d="M0,0 L6,3 L0,6 Z" fill="currentColor" />
              </marker>
            </defs>
            <path d="M600 0 V13 H350 V28" stroke="currentColor" strokeWidth="1.5" markerEnd="url(#root-arrow)" />
            <path d="M600 0 V13 H850 V28" stroke="currentColor" strokeWidth="1.5" markerEnd="url(#root-arrow)" />
            <path d="M600 0 V13 H1100 V28" stroke="currentColor" strokeWidth="1.5" markerEnd="url(#root-arrow)" />
          </svg>

          <div className="grid grid-cols-12 gap-2.5 items-start">
            {/* Branch 1: Array / String (5 leaf patterns -> 7 cols) */}
            <div className="col-span-7 rounded-xl border border-border bg-background/60 p-3">
              <div className="flex justify-center">
                <span className="px-3 py-1 rounded-md border border-border bg-card font-semibold text-xs">
                  Array / String
                </span>
              </div>

              <SplitArrows
                leftLabel="Pair / Triplet"
                rightLabel="Subarray / Substring"
                leftTone="neutral"
                rightTone="neutral"
                leftX={40}
                rightX={140}
              />

              <div className="grid grid-cols-5 gap-2 items-start">
                {/* Pair / Triplet (2 leaf patterns -> 2 cols) */}
                <div className="col-span-2 rounded-lg border border-border/80 bg-card/40 p-2 flex flex-col items-center">
                  <div className="text-[11px] font-semibold px-2.5 py-1 rounded border border-border bg-background whitespace-nowrap">
                    Array Pair / Triplet
                  </div>
                  <DownArrow />
                  <div className="text-[10px] font-mono font-semibold px-2.5 py-0.5 rounded-full border border-border bg-background text-foreground">
                    Sorted?
                  </div>
                  <SplitArrows leftLabel="Yes" rightLabel="No" leftTone="yes" rightTone="no" />
                  <div className="w-full grid grid-cols-2 gap-1.5">
                    <PatternBox
                      title="Two Pointer"
                      problems={[167, 15, 16, 18]}
                      patternId="two-pointers"
                      onSelectPattern={onSelectPattern}
                    />
                    <PatternBox
                      title="HashMap"
                      problems={[1, 454, 219]}
                      patternId="arrays-hashing"
                      onSelectPattern={onSelectPattern}
                    />
                  </div>
                </div>

                {/* Subarray / Substring (3 leaf patterns -> 3 cols) */}
                <div className="col-span-3 rounded-lg border border-border/80 bg-card/40 p-2 flex flex-col items-center">
                  <div className="text-[11px] font-semibold px-2.5 py-1 rounded border border-border bg-background whitespace-nowrap">
                    Subarray / Substring
                  </div>
                  <DownArrow />
                  <div className="text-[10px] font-mono font-semibold px-2.5 py-0.5 rounded-full border border-border bg-background text-foreground">
                    +ve numbers?
                  </div>
                  <SplitArrows
                    leftLabel="Yes"
                    rightLabel="No"
                    leftTone="yes"
                    rightTone="no"
                    leftX={33}
                    rightX={133}
                  />
                  <div className="w-full grid grid-cols-3 gap-1.5 items-start">
                    <div className="col-span-1 flex flex-col items-center">
                      <DownArrow label="window" />
                      <PatternBox
                        title="Sliding Window"
                        problems={[209, 3, 76]}
                        patternId="sliding-window"
                        onSelectPattern={onSelectPattern}
                      />
                    </div>
                    <div className="col-span-2 flex flex-col items-center">
                      <SplitArrows
                        leftLabel="max overall sum"
                        rightLabel="size=k / sum / count"
                        leftTone="neutral"
                        rightTone="neutral"
                      />
                      <div className="w-full grid grid-cols-2 gap-1.5">
                        <PatternBox
                          title="Kadane's Algo"
                          problems={[53, 918, 1186]}
                          patternId="dynamic-programming"
                          onSelectPattern={onSelectPattern}
                        />
                        <PatternBox
                          title="Prefix Sum"
                          problems={[560, 974, 525]}
                          patternId="arrays-hashing"
                          onSelectPattern={onSelectPattern}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Branch 2: Linked List (2 leaf patterns side-by-side -> 3 cols) */}
            <div className="col-span-3 rounded-xl border border-border bg-background/60 p-3 flex flex-col items-center">
              <span className="px-3 py-1 rounded-md border border-border bg-card font-semibold text-xs">
                Linked List
              </span>
              <SplitArrows
                leftLabel="middle / cycle"
                rightLabel="reverse segment"
                leftTone="neutral"
                rightTone="neutral"
              />
              <div className="w-full grid grid-cols-2 gap-1.5 items-start">
                <PatternBox
                  title="Fast & Slow Pointer"
                  problems={[876, 141, 142, 143]}
                  patternId="linked-list"
                  onSelectPattern={onSelectPattern}
                />
                <PatternBox
                  title="In-place Reversal"
                  problems={[206, 92, 24, 25]}
                  patternId="linked-list"
                  onSelectPattern={onSelectPattern}
                />
              </div>
            </div>

            {/* Branch 3: Interval (1 leaf pattern -> 2 cols) */}
            <div className="col-span-2 rounded-xl border border-border bg-background/60 p-3 flex flex-col items-center">
              <span className="px-3 py-1 rounded-md border border-border bg-card font-semibold text-xs">
                Interval
              </span>
              <DownArrow label="merge / overlap" />
              <PatternBox
                title="Sort + Greedy"
                problems={[56, 57, 435, 452]}
                patternId="intervals"
                onSelectPattern={onSelectPattern}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
