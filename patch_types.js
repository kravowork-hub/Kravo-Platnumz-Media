const fs = require('fs');
let code = fs.readFileSync('src/types.ts', 'utf-8');

if (!code.includes('round?: number;')) {
  code = code.replace(
    "category?: string; // e.g. \"Stage 1\", \"Women's Division\"",
    "category?: string; // e.g. \"Stage 1\", \"Women's Division\"\n  round?: number;\n  position?: number;"
  );
}

if (!code.includes('isBracket?: boolean;')) {
  code = code.replace(
    "matches: TournamentMatch[];",
    "matches: TournamentMatch[];\n  isBracket?: boolean;"
  );
}

fs.writeFileSync('src/types.ts', code);
