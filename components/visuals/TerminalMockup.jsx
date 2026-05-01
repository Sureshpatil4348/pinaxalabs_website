'use client';

import { useEffect, useState } from 'react';

const ROWS = [
  { time: '09:14:32', pair: 'USD/INR', amount: '$4,200,000', action: 'HEDGE · FWD 90D', status: 'EXECUTED', spread: '-0.12%' },
  { time: '09:14:35', pair: 'EUR/INR', amount: '$1,850,000', action: 'HEDGE · OPTION', status: 'EXECUTED', spread: '-0.09%' },
  { time: '09:14:41', pair: 'GBP/INR', amount: '$740,000', action: 'NATURAL HEDGE', status: 'MATCHED', spread: '0.00%' },
  { time: '09:15:02', pair: 'JPY/INR', amount: '$280,000', action: 'HEDGE · FWD 30D', status: 'EXECUTED', spread: '-0.07%' },
  { time: '09:15:18', pair: 'AED/INR', amount: '$3,100,000', action: 'HEDGE · SWAP', status: 'PENDING', spread: '—' },
  { time: '09:15:29', pair: 'SGD/INR', amount: '$620,000', action: 'HEDGE · FWD 60D', status: 'EXECUTED', spread: '-0.11%' },
  { time: '09:15:44', pair: 'USD/INR', amount: '$9,500,000', action: 'HEDGE · COLLAR', status: 'EXECUTED', spread: '-0.08%' },
];

function TerminalRow({ row }) {
  return (
    <div className="terminal-row px-4 py-2.5 border-b border-white/[0.03]">
      <div
        className="grid gap-0"
        style={{ gridTemplateColumns: '5rem 5rem 6.5rem 1fr 5rem 3.5rem' }}
      >
        <span className="font-mono text-2xs text-muted">{row.time}</span>
        <span className="font-mono text-2xs text-cream font-medium">{row.pair}</span>
        <span className="font-mono text-2xs text-cream-muted">{row.amount}</span>
        <span className="font-mono text-2xs text-muted">{row.action}</span>
        <span className={`font-mono text-2xs font-semibold ${
          row.status === 'EXECUTED' ? 'text-green' :
          row.status === 'MATCHED' ? 'text-blue-400' : 'text-yellow-400/80'
        }`}>
          {row.status}
        </span>
        <span className="font-mono text-2xs text-green">{row.spread}</span>
      </div>
    </div>
  );
}

export default function TerminalMockup() {
  const [visibleRows, setVisibleRows] = useState([]);
  const [cursor, setCursor] = useState(true);

  useEffect(() => {
    const id = window.setInterval(() => setCursor((c) => !c), 530);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    let i = 0;
    setVisibleRows([]);
    let timeoutId;

    const step = () => {
      if (i >= ROWS.length) return;
      const row = ROWS[i];
      i += 1;
      setVisibleRows((prev) => [...prev, row]);
      timeoutId = window.setTimeout(step, 380);
    };

    step();

    return () => {
      if (timeoutId != null) window.clearTimeout(timeoutId);
    };
  }, []);

  return (
    <div className="relative w-full min-w-0 max-w-xl mx-auto lg:mx-0">
      {/* Glow effect behind terminal */}
      <div
        className="absolute -inset-8 rounded-3xl opacity-20 blur-3xl pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at center, #00D084 0%, transparent 70%)' }}
      />

      <div
        className="relative rounded-2xl border border-navy-border overflow-hidden min-w-0"
        style={{
          background: 'linear-gradient(160deg, #0D1E35 0%, #091422 100%)',
          boxShadow: '0 24px 60px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.06)',
        }}
      >
        {/* Terminal chrome */}
        <div className="flex items-center gap-2 px-4 py-3 border-b border-navy-border min-w-0">
          <div className="flex gap-1.5 shrink-0">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
            <span className="w-2.5 h-2.5 rounded-full bg-green/60" />
          </div>
          <span className="font-mono text-2xs text-muted ml-2 tracking-wider truncate min-w-0">
            PINAXA · LIVE EXPOSURE LOG
          </span>
          <span className="ml-auto flex shrink-0 items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-green animate-pulse" />
            <span className="font-mono text-2xs text-green">LIVE</span>
          </span>
        </div>

        {/* Table: fixed column grid — scroll horizontally when narrower than ~36rem */}
        <div className="overflow-x-auto overscroll-x-contain min-w-0">
          <div className="min-w-[36rem]">
            <div
              className="grid gap-0 px-4 py-2 border-b border-navy-border"
              style={{ gridTemplateColumns: '5rem 5rem 6.5rem 1fr 5rem 3.5rem' }}
            >
              {['TIME', 'PAIR', 'AMOUNT', 'ACTION', 'STATUS', 'SAVED'].map((h) => (
                <span key={h} className="font-mono text-2xs text-muted tracking-widest uppercase">{h}</span>
              ))}
            </div>

            <div className="min-h-[260px]">
              {visibleRows.map((row) => (
                <TerminalRow
                  key={`${row.time}-${row.pair}-${row.amount}`}
                  row={row}
                />
              ))}

              <div className="px-4 py-2.5 flex items-center gap-1">
                <span className="font-mono text-2xs text-muted">›</span>
                <span
                  className="inline-block w-2 h-3.5 bg-green ml-1"
                  style={{ opacity: cursor ? 1 : 0, transition: 'opacity 0.1s' }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Footer stats */}
        <div className="border-t border-navy-border px-4 py-3 flex flex-wrap items-end justify-between gap-x-4 gap-y-3">
          <div className="flex gap-6">
            <div>
              <p className="font-mono text-2xs text-muted">HEDGED TODAY</p>
              <p className="font-mono text-xs text-cream font-semibold">$20.29M</p>
            </div>
            <div>
              <p className="font-mono text-2xs text-muted">FX SAVED</p>
              <p className="font-mono text-xs text-green font-semibold">$284,060</p>
            </div>
            <div>
              <p className="font-mono text-2xs text-muted">AVG SPREAD</p>
              <p className="font-mono text-xs text-cream font-semibold">-0.094%</p>
            </div>
          </div>
          <span className="font-mono text-2xs text-muted">IFRS 9 · RBI UFCE</span>
        </div>
      </div>
    </div>
  );
}
