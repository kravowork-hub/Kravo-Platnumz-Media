import React from 'react';
import { TournamentMatch } from '../types';
import { User, Circle } from 'lucide-react';

interface Props {
  matches: TournamentMatch[];
}

const renderFlag = (code?: string) => {
  if (!code) return null;
  return (
    <img 
      src={`https://flagcdn.com/w20/${code.toLowerCase()}.png`} 
      alt={code}
      className="w-4 h-auto inline-block rounded-sm"
    />
  );
};

export const TournamentBracket: React.FC<Props> = ({ matches }) => {
  const maxRound = Math.max(...matches.map(m => m.round || 1), 1);
  const rounds = Array.from({ length: maxRound }, (_, i) => i + 1);

  // Calculate needed height based on round 1 (assume ~100px per match + padding)
  const r1Count = matches.filter(m => (m.round || 1) === 1).length || 1;
  const containerHeight = Math.max(r1Count * 110, 300);

  return (
    <div className="overflow-x-auto pb-8 pt-6 custom-scrollbar bg-white rounded-lg border border-gray-200 shadow-inner mt-4">
      <div className="flex gap-12 min-w-max px-6" style={{ height: containerHeight }}>
        {rounds.map((roundNum, roundIdx) => {
          const roundMatches = matches
            .filter(m => (m.round || 1) === roundNum)
            .sort((a, b) => (a.position || 0) - (b.position || 0));
          
          let roundName = `Round ${roundNum}`;
          if (roundNum === maxRound) roundName = 'Final';
          else if (roundNum === maxRound - 1) roundName = 'Semi final';
          else if (roundNum === maxRound - 2) roundName = 'Quarter final';
          else if (roundNum === maxRound - 3) roundName = 'Last sixteen';

          return (
            <div key={roundNum} className="flex flex-col relative w-[250px]">
              {/* Round Header */}
              <div className="absolute top-[-30px] w-full border-b-2 border-[#5c6b90] pb-1 mb-4">
                <span className="text-[#5c6b90] text-sm font-medium tracking-wide">
                  {roundName}
                </span>
              </div>
              
              {/* Matches */}
              <div className="flex-1 flex flex-col justify-around">
                {Array.from({ length: Math.ceil(roundMatches.length / 2) }).map((_, pairIdx) => {
                  const m1 = roundMatches[pairIdx * 2];
                  const m2 = roundMatches[pairIdx * 2 + 1];
                  const hasNextRound = roundNum < maxRound;
                  
                  return (
                    <div key={pairIdx} className="relative flex flex-col justify-between" style={{ height: `calc(100% / ${Math.max(1, roundMatches.length / 2)})`, padding: '1rem 0' }}>
                      
                      {/* Connection Lines (Drawn from pair container) */}
                      {hasNextRound && m1 && m2 && (
                        <>
                          {/* Top Card to Center */}
                          <div className="absolute left-[250px] top-[calc(1rem+44px)] w-[24px] border-t-2 border-r-2 rounded-tr-lg border-[#5c6b90]" style={{ height: 'calc(50% - 44px)' }}></div>
                          {/* Bottom Card to Center */}
                          <div className="absolute left-[250px] bottom-[calc(1rem+44px)] w-[24px] border-b-2 border-r-2 rounded-br-lg border-[#5c6b90]" style={{ height: 'calc(50% - 44px)' }}></div>
                          {/* Center to Next Round */}
                          <div className="absolute left-[274px] top-[50%] w-[24px] border-t-2 border-[#5c6b90]"></div>
                        </>
                      )}
                      {/* Handle single match routing (e.g. bye or final) */}
                      {hasNextRound && m1 && !m2 && (
                         <div className="absolute left-[250px] top-[50%] w-[48px] border-t-2 border-[#5c6b90]"></div>
                      )}

                      {[m1, m2].map((match, idx) => {
                        if (!match) return <div key={"empty"+idx} className="flex-1"></div>;
                        
                        const isLive = match.status === 'live';
                        const bgColor = isLive ? 'bg-[#1b2a59]' : 'bg-[#f4f5f7]';
                        const textColor = isLive ? 'text-white' : 'text-[#333]';
                        const badgeBg = isLive ? 'bg-[#4b5c87]' : 'bg-[#5c6b90]';
                        const headerTextColor = isLive ? 'text-white/70' : 'text-[#888]';
                        const avatarBg = isLive ? 'bg-[#3b4c77]' : 'bg-[#e2e4e9]';
                        const avatarIconColor = isLive ? '#fff' : '#9ca3af';
                        const matchCardBorder = isLive ? 'border-[#1b2a59]' : 'border-gray-200';
                        
                        return (
                          <div key={match.id} className="relative w-full z-10 h-[88px]">
                            <div className={`rounded-lg overflow-hidden border ${matchCardBorder} flex flex-col h-full shadow-sm`}>
                              
                              {/* Match Header */}
                              <div className={`flex justify-between items-center ${isLive ? 'bg-[#1b2a59]' : 'bg-white'}`}>
                                <div className={`${badgeBg} text-white text-[10px] px-2 py-0.5 rounded-br-md font-medium`}>
                                  {match.matchInfo || `Match ${match.position}`}
                                </div>
                                <div className={`flex items-center gap-3 pr-2 text-[10px] ${headerTextColor}`}>
                                  <span>{match.status === 'live' ? 'LIVE' : 'T?'}</span>
                                  <span>{isLive ? '' : 'Aug 28, 03:00 PM'}</span>
                                </div>
                              </div>
                              
                              {/* Match Body */}
                              <div className={`${bgColor} flex-1 flex flex-col justify-center px-2 py-1`}>
                                
                                {/* Player 1 */}
                                <div className="flex justify-between items-center py-0.5">
                                  <div className="flex items-center gap-2">
                                    <div className={`w-5 h-5 rounded-full ${avatarBg} flex items-center justify-center`}>
                                      <User size={12} color={avatarIconColor} />
                                    </div>
                                    {renderFlag(match.player1Flag)}
                                    <span className={`text-[13px] font-medium truncate max-w-[140px] ${textColor} ${match.status === 'completed' && parseInt(match.score1) > parseInt(match.score2) ? 'font-bold' : ''}`}>
                                      {match.player1 || "TBD"}
                                    </span>
                                  </div>
                                  <span className={`text-[13px] font-bold ${textColor}`}>
                                    {match.score1 || "-"}
                                  </span>
                                </div>
                                
                                {/* Player 2 */}
                                <div className="flex justify-between items-center py-0.5 mt-0.5">
                                  <div className="flex items-center gap-2">
                                    <div className={`w-5 h-5 rounded-full ${avatarBg} flex items-center justify-center`}>
                                      <User size={12} color={avatarIconColor} />
                                    </div>
                                    {renderFlag(match.player2Flag)}
                                    <span className={`text-[13px] font-medium truncate max-w-[140px] ${textColor} ${match.status === 'completed' && parseInt(match.score2) > parseInt(match.score1) ? 'font-bold' : ''}`}>
                                      {match.player2 || "TBD"}
                                    </span>
                                  </div>
                                  <span className={`text-[13px] font-bold ${textColor}`}>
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
