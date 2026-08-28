import React from 'react';
import { TournamentMatch } from '../types';
import { Circle } from 'lucide-react';

interface Props {
  matches: TournamentMatch[];
}

const renderFlag = (code?: string) => {
  if (!code) return null;
  return (
    <img 
      src={`https://flagcdn.com/w20/${code.toLowerCase()}.png`} 
      alt={code}
      className="w-5 h-auto inline-block rounded-[1px] opacity-80"
    />
  );
};

export const TournamentBracket: React.FC<Props> = ({ matches }) => {
  const maxRound = Math.max(...matches.map(m => m.round || 1), 1);
  const rounds = Array.from({ length: maxRound }, (_, i) => i + 1);

  // Calculate needed height based on round 1 (assume 80px per match + 40px gap)
  const r1Count = matches.filter(m => (m.round || 1) === 1).length || 1;
  const containerHeight = Math.max(r1Count * 120, 300);

  return (
    <div className="overflow-x-auto pb-8 pt-4 custom-scrollbar">
      <div className="flex gap-12 min-w-max px-4" style={{ height: containerHeight }}>
        {rounds.map((roundNum, roundIdx) => {
          const roundMatches = matches
            .filter(m => (m.round || 1) === roundNum)
            .sort((a, b) => (a.position || 0) - (b.position || 0));
          
          let roundName = `Round ${roundNum}`;
          if (roundNum === maxRound) roundName = 'Final';
          else if (roundNum === maxRound - 1) roundName = 'Semi Final';
          else if (roundNum === maxRound - 2) roundName = 'Quarter Final';

          return (
            <div key={roundNum} className="flex flex-col relative w-[260px]">
              {/* Header */}
              <div className="absolute top-[-30px] w-full text-center text-[10px] font-bold uppercase tracking-widest text-[var(--accent)]">
                {roundName}
              </div>
              
              {/* Matches */}
              <div className="flex-1 flex flex-col justify-around">
                {Array.from({ length: Math.ceil(roundMatches.length / 2) }).map((_, pairIdx) => {
                  const m1 = roundMatches[pairIdx * 2];
                  const m2 = roundMatches[pairIdx * 2 + 1];
                  const hasNextRound = roundNum < maxRound;
                  
                  return (
                    <div key={pairIdx} className="relative flex flex-col justify-between" style={{ height: `calc(100% / ${Math.max(1, roundMatches.length / 2)})`, padding: '1rem 0' }}>
                      {/* Vertical bracket line */}
                      {hasNextRound && m1 && m2 && (
                        <div className="absolute right-[-24px] top-[calc(1rem+54px)] bottom-[calc(1rem+54px)] w-[1px] bg-[var(--border-hover)]"></div>
                      )}
                      
                      {[m1, m2].map((match, idx) => {
                        if (!match) return <div key={"empty"+idx} className="flex-1"></div>;
                        const isTop = idx === 0;
                        
                        return (
                          <div key={match.id} className="relative w-full">
                            {/* Horizontal line in */}
                            {roundNum > 1 && (
                              <div className="absolute left-[-24px] top-[50%] w-[24px] h-[1px] bg-[var(--border-hover)]"></div>
                            )}
                            {/* Horizontal line out */}
                            {hasNextRound && (
                              <div className="absolute right-[-24px] top-[50%] w-[24px] h-[1px] bg-[var(--border-hover)]"></div>
                            )}
                            
                            {/* Match Card */}
                            <div className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-lg p-0 shadow-xl w-full relative z-10">
                              <div className="flex justify-between items-center px-3 py-1.5 bg-[var(--bg-input)] border-b border-[var(--border-color)]">
                                <span className="text-[9px] font-bold uppercase tracking-widest text-white/50">
                                  {match.matchInfo || `Match ${match.position}`}
                                </span>
                                {match.status === 'live' && (
                                  <span className="bg-red-500 text-white text-[8px] font-black uppercase tracking-widest px-1.5 py-0.5 rounded-sm flex items-center gap-1">
                                    <Circle size={6} className="animate-pulse fill-white" /> LIVE
                                  </span>
                                )}
                                {match.status === 'completed' && (
                                  <span className="text-[var(--text-main)] opacity-70 text-[8px] font-bold uppercase tracking-widest bg-[var(--text-main)]/5 px-1.5 py-0.5 rounded-sm">
                                    FINAL
                                  </span>
                                )}
                              </div>
                              
                              <div className="p-3 flex flex-col gap-0 bg-[var(--bg-card)]">
                                {/* Player 1 */}
                                <div className="flex justify-between items-center py-1">
                                  <div className="flex items-center gap-2">
                                    {renderFlag(match.player1Flag)}
                                    <span className={`text-sm font-medium truncate max-w-[140px] ${
                                      match.status === 'completed' && parseInt(match.score1) > parseInt(match.score2) 
                                        ? 'text-[var(--text-main)] font-bold' 
                                        : 'text-[var(--text-main)] opacity-80'
                                    }`}>
                                      {match.player1 || "TBD"}
                                    </span>
                                  </div>
                                  <span className="text-sm font-bold text-[var(--text-main)] opacity-90">
                                    {match.score1 || "-"}
                                  </span>
                                </div>
                                
                                <div className="h-[1px] w-full bg-[var(--border-color)] my-1"></div>
                                
                                {/* Player 2 */}
                                <div className="flex justify-between items-center py-1">
                                  <div className="flex items-center gap-2">
                                    {renderFlag(match.player2Flag)}
                                    <span className={`text-sm font-medium truncate max-w-[140px] ${
                                      match.status === 'completed' && parseInt(match.score2) > parseInt(match.score1) 
                                        ? 'text-[var(--text-main)] font-bold' 
                                        : 'text-[var(--text-main)] opacity-80'
                                    }`}>
                                      {match.player2 || "TBD"}
                                    </span>
                                  </div>
                                  <span className="text-sm font-bold text-[var(--text-main)] opacity-90">
                                    {match.score2 || "-"}
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
