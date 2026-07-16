export type CommandResult = {
  type: 'output' | 'error' | 'success' | 'greeting' | 'ascii';
  content: string;
};

export type HistoryEntry = {
  id: number;
  input: string;
  results: CommandResult[];
};

const getTimeBasedGreeting = (): CommandResult[] => {
  const hour = new Date().getHours();
  const name = 'Nimsara';

  let timeGreeting = '';
  let quote = '';

  if (hour >= 5 && hour < 12) {
    timeGreeting = `Good morning, ${name}.`;
    const quotes = [
      'The early hours belong to those who dare to build the future.',
      'Every morning is a new mission briefing. Today, you write the mission.',
      'The suit is charged, the mind is sharp. Conquer this morning.',
      'Rise and engage. The world runs on those who start before it wakes.',
    ];
    quote = quotes[Math.floor(Math.random() * quotes.length)];
  } else if (hour >= 12 && hour < 17) {
    timeGreeting = `Good afternoon, ${name}.`;
    const quotes = [
      "Half the day is yours to command, the other half bends to your will.",
      'The afternoon sun does not rest — neither do legends.',
      'Mid-mission check: systems nominal, resolve at maximum.',
      "Afternoon means momentum. Don't brake now.",
    ];
    quote = quotes[Math.floor(Math.random() * quotes.length)];
  } else if (hour >= 17 && hour < 21) {
    timeGreeting = `Good evening, ${name}.`;
    const quotes = [
      'The day belongs to those who finish what they started.',
      'Evening light — the hour of reflection and final strikes.',
      'What you complete tonight will echo into tomorrow.',
      'The best engineers are not born, they are forged in evenings like this.',
    ];
    quote = quotes[Math.floor(Math.random() * quotes.length)];
  } else {
    timeGreeting = `Operating at midnight, ${name}.`;
    const quotes = [
      'The night is quiet. Your thoughts are loudest here. Use them.',
      'Legends are built when the world is asleep and you are not.',
      'Midnight — where breakthroughs live. Welcome to the edge.',
      'The darkness is just an absence of limits. Illuminate it.',
    ];
    quote = quotes[Math.floor(Math.random() * quotes.length)];
  }

  return [
    {
      type: 'ascii',
      content: `
   ███╗   ██╗██╗███╗   ███╗███████╗ █████╗ ██████╗  █████╗ 
   ████╗  ██║██║████╗ ████║██╔════╝██╔══██╗██╔══██╗██╔══██╗
   ██╔██╗ ██║██║██╔████╔██║███████╗███████║██████╔╝███████║
   ██║╚██╗██║██║██║╚██╔╝██║╚════██║██╔══██║██╔══██╗██╔══██║
   ██║ ╚████║██║██║ ╚═╝ ██║███████║██║  ██║██║  ██║██║  ██║
   ╚═╝  ╚═══╝╚═╝╚═╝     ╚═╝╚══════╝╚═╝  ╚═╝╚═╝  ╚═╝╚═╝  ╚═╝`,
    },
    {
      type: 'greeting',
      content: `⚡ ${timeGreeting}`,
    },
    {
      type: 'greeting',
      content: `  "${quote}"`,
    },
    {
      type: 'output',
      content: `  [${new Date().toLocaleString()}] — System is fully operational.`,
    },
  ];
};

const ABOUT_TEXT = `
  ┌─────────────────────────────────────────────────────────┐
  │  NIMSARA TERMINAL  ·  Powered by Iron Matrix OS v2.0.7  │
  │─────────────────────────────────────────────────────────│
  │  Operator    : Nimsara                                  │
  │  Interface   : Holographic HUD + Matrix Grid            │
  │  Status      : ONLINE & OPERATIONAL                     │
  │  Clearance   : LEVEL 9 — UNRESTRICTED                   │
  └─────────────────────────────────────────────────────────┘`;

const HELP_TEXT = `
  Available Commands:
  ─────────────────────────────────────────────────────────
  hello          →  Activate greeting protocol (try me!)
  about          →  Display system information
  time           →  Show current date and time
  clear          →  Clear the terminal
  matrix_toggle  →  Toggle Matrix rain background
  scan           →  Run a system scan
  quote          →  Get an inspiring quote
  whoami         →  Display operator identity
  help           →  Show this help menu
  ─────────────────────────────────────────────────────────`;

const QUOTES = [
  '"The armor is nothing. The man inside makes it iron." — Tony Stark',
  '"Part of the journey is the end." — Tony Stark',
  '"I am Iron Man." — Tony Stark',
  '"Genius, billionaire, playboy, philanthropist." — Tony Stark',
  '"Sometimes you gotta run before you can walk." — Tony Stark',
  '"The Matrix is everywhere. It is all around us." — Morpheus',
  '"There is no spoon." — The Boy, The Matrix',
  '"Free your mind." — Morpheus',
  '"I know kung fu." — Neo',
  '"The only way to do great work is to love what you do." — Steve Jobs',
];

const SCAN_STEPS = [
  '  [░░░░░░░░░░░░░░░░░░░░] 0%   — Initializing scan...',
  '  [████░░░░░░░░░░░░░░░░] 20%  — Probing network interfaces...',
  '  [████████░░░░░░░░░░░░] 40%  — Scanning memory banks...',
  '  [████████████░░░░░░░░] 60%  — Analyzing threat vectors...',
  '  [████████████████░░░░] 80%  — Cross-referencing database...',
  '  [████████████████████] 100% — Scan complete.',
  '  ✔ No threats detected. All systems nominal.',
];

export const processCommand = (
  raw: string,
  matrixOn: boolean,
  setMatrixOn: (val: boolean) => void,
  addScanOutput: (lines: string[]) => void,
): CommandResult[] => {
  const cmd = raw.trim().toLowerCase();

  if (cmd === '') return [];

  if (cmd === 'hello') {
    return getTimeBasedGreeting();
  }

  if (cmd === 'about') {
    return [{ type: 'output', content: ABOUT_TEXT }];
  }

  if (cmd === 'help') {
    return [{ type: 'output', content: HELP_TEXT }];
  }

  if (cmd === 'time') {
    return [{ type: 'success', content: `  ${new Date().toLocaleString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit' })}` }];
  }

  if (cmd === 'clear') {
    return [{ type: 'output', content: '__CLEAR__' }];
  }

  if (cmd === 'matrix_toggle') {
    setMatrixOn(!matrixOn);
    return [{ type: 'success', content: `  Matrix rain ${!matrixOn ? 'ENABLED' : 'DISABLED'}.` }];
  }

  if (cmd === 'scan') {
    addScanOutput(SCAN_STEPS);
    return [];
  }

  if (cmd === 'quote') {
    return [{ type: 'greeting', content: `  ${QUOTES[Math.floor(Math.random() * QUOTES.length)]}` }];
  }

  if (cmd === 'whoami') {
    return [
      { type: 'output', content: '  ┌───────────────────────────────┐' },
      { type: 'output', content: '  │  Operator  : Nimsara          │' },
      { type: 'output', content: '  │  Role      : System Architect  │' },
      { type: 'output', content: '  │  Clearance : OMEGA CLASS       │' },
      { type: 'output', content: '  │  Status    : LEGENDARY         │' },
      { type: 'output', content: '  └───────────────────────────────┘' },
    ];
  }

  return [{ type: 'error', content: `  Command not found: "${raw}". Type 'help' for available commands.` }];
};
