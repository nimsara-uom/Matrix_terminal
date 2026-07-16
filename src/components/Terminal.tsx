import { useState, useRef, useEffect, KeyboardEvent } from 'react';
import { processCommand } from './commands';
import type { HistoryEntry, CommandResult } from './commands';
import './Terminal.css';

interface TerminalProps {
  matrixOn: boolean;
  setMatrixOn: (val: boolean) => void;
}

const BOOT_LINES = [
  '  Initializing NIMSARA OS...',
  '  Loading Iron Matrix kernel... ████████████████ 100%',
  '  Mounting HUD subsystems...',
  '  Establishing secure connection... OK',
  '  Neural interface calibrated.',
  '  Welcome, Nimsara. Type "hello" to begin.',
];

const Terminal = ({ matrixOn, setMatrixOn }: TerminalProps) => {
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [input, setInput] = useState('');
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [cmdHistIdx, setCmdHistIdx] = useState(-1);
  const [booted, setBooted] = useState(false);
  const [bootLines, setBootLines] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  let entryId = useRef(0);

  // Boot sequence
  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      if (i < BOOT_LINES.length) {
        setBootLines(prev => [...prev, BOOT_LINES[i]]);
        i++;
      } else {
        clearInterval(timer);
        setTimeout(() => setBooted(true), 400);
      }
    }, 280);
    return () => clearInterval(timer);
  }, []);

  // Autoscroll
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history, bootLines]);

  // Focus input on click anywhere
  const handleWrapperClick = () => inputRef.current?.focus();

  // Animated scan output helper
  const addScanOutput = (lines: string[]) => {
    let i = 0;
    const id = ++entryId.current;
    setHistory(prev => [...prev, { id, input: '__scan__', results: [{ type: 'output', content: lines[0] }] }]);
    const t = setInterval(() => {
      i++;
      if (i >= lines.length) { clearInterval(t); return; }
      setHistory(prev =>
        prev.map(e =>
          e.id === id
            ? { ...e, results: [...e.results, { type: i === lines.length - 1 ? 'success' : 'output' as const, content: lines[i] }] }
            : e
        )
      );
    }, 350);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      const raw = input.trim();
      if (!raw) return;

      const results = processCommand(raw, matrixOn, setMatrixOn, addScanOutput);

      if (results.length === 1 && results[0].content === '__CLEAR__') {
        setHistory([]);
        setInput('');
        setCmdHistIdx(-1);
        return;
      }

      const id = ++entryId.current;
      setHistory(prev => [...prev, { id, input: raw, results }]);
      setCmdHistory(prev => [raw, ...prev]);
      setCmdHistIdx(-1);
      setInput('');
    }

    if (e.key === 'ArrowUp') {
      e.preventDefault();
      const nextIdx = Math.min(cmdHistIdx + 1, cmdHistory.length - 1);
      setCmdHistIdx(nextIdx);
      setInput(cmdHistory[nextIdx] ?? '');
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      const nextIdx = Math.max(cmdHistIdx - 1, -1);
      setCmdHistIdx(nextIdx);
      setInput(cmdHistory[nextIdx] ?? '');
    }
  };

  return (
    <div className="terminal-wrapper" onClick={handleWrapperClick}>
      <div className="terminal-container">
        {/* Terminal header */}
        <div className="terminal-header">
          <div className="terminal-header__dots">
            <span className="t-dot t-dot--red" />
            <span className="t-dot t-dot--yellow" />
            <span className="t-dot t-dot--green" />
          </div>
          <span className="terminal-header__title">NIMSARA TERMINAL — IRON MATRIX OS</span>
          <span className="terminal-header__status">● LIVE</span>
        </div>

        {/* Terminal body */}
        <div className="terminal-body">
          {/* Boot sequence */}
          {bootLines.map((line, i) => (
            <div key={`boot-${i}`} className="terminal-line terminal-line--boot">{line}</div>
          ))}
          {booted && <div className="terminal-line terminal-line--divider">{'─'.repeat(60)}</div>}

          {/* Command history */}
          {history.map(entry => (
            <div key={entry.id} className="terminal-entry">
              {entry.input !== '__scan__' && (
                <div className="terminal-line terminal-line--input">
                  <span className="prompt">NIMSARA&nbsp;›&nbsp;</span>
                  {entry.input}
                </div>
              )}
              {entry.results.map((r, ri) => (
                <ResultLine key={ri} result={r} />
              ))}
            </div>
          ))}

          {/* Input line */}
          {booted && (
            <div className="terminal-line terminal-line--active">
              <span className="prompt">NIMSARA&nbsp;›&nbsp;</span>
              <div className="terminal-input-wrapper">
                <span className="terminal-typed">{input}</span>
                <span className="terminal-cursor" />
                <input
                  ref={inputRef}
                  className="terminal-input"
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  autoFocus
                  spellCheck={false}
                  autoComplete="off"
                  aria-label="Terminal input"
                />
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>
      </div>
    </div>
  );
};

const ResultLine = ({ result }: { result: CommandResult }) => {
  const cls = {
    output: 'terminal-line--output',
    error: 'terminal-line--error',
    success: 'terminal-line--success',
    greeting: 'terminal-line--greeting',
    ascii: 'terminal-line--ascii',
  }[result.type];

  return (
    <pre className={`terminal-line ${cls}`}>{result.content}</pre>
  );
};

export default Terminal;
