
import React, { useState, useEffect, useRef } from 'react';
import { 
  Trophy, 
  Calendar, 
  BarChart3, 
  Search, 
  Bell, 
  Zap,
  ChevronRight,
  MapPin,
  Circle,
  Radio,
  ExternalLink,
  ShieldCheck,
  Activity,
  X,
  Star,
  BrainCircuit,
  History,
  PlayCircle,
  Loader2,
  Sun,
  Moon,
  Minimize2,
  Maximize2,
  LayoutGrid,
  Info,
  ChevronUp
} from 'lucide-react';
import { MOCK_MATCHES, MOCK_BATTERS, MOCK_PLAYER_PROFILES } from './constants.tsx';
import { MatchStatus, Match, PlayerProfile } from './types.ts';
import { getMatchAnalysis, getPlayerAIAnalysis } from './services/geminiService.ts';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'home' | 'matches' | 'table' | 'ai'>('home');
  const [selectedMatch, setSelectedMatch] = useState<Match>(MOCK_MATCHES[0]);
  const [selectedPlayer, setSelectedPlayer] = useState<PlayerProfile | null>(null);
  const [aiInsight, setAiInsight] = useState<string>('Analyzing match situation...');
  const [playerAiAnalysis, setPlayerAiAnalysis] = useState<string>('');
  const [isPlayerAiLoading, setIsPlayerAiLoading] = useState(false);
  
  // App UI States
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isMiniView, setIsMiniView] = useState(false);
  
  // AI Tab specific states
  const [selectedAiMatch, setSelectedAiMatch] = useState<Match | null>(null);
  const [aiTabAnalysis, setAiTabAnalysis] = useState<string>('');
  const [isAiTabLoading, setIsAiTabLoading] = useState(false);

  const [isAiLoading, setIsAiLoading] = useState(false);
  
  const refreshTimerRef = useRef<number | null>(null);

  // Theme management
  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.remove('light-theme');
    } else {
      document.body.classList.add('light-theme');
    }
  }, [isDarkMode]);

  useEffect(() => {
    const fetchInsight = async () => {
      setIsAiLoading(true);
      const data = await getMatchAnalysis(selectedMatch);
      setAiInsight(data.text);
      setIsAiLoading(false);
    };
    if (activeTab === 'home' && selectedMatch.status === MatchStatus.LIVE) fetchInsight();
  }, [selectedMatch, activeTab]);

  useEffect(() => {
    const fetchPlayerAnalysis = async () => {
      if (!selectedPlayer) return;
      setIsPlayerAiLoading(true);
      setPlayerAiAnalysis('');
      const analysis = await getPlayerAIAnalysis(selectedPlayer);
      setPlayerAiAnalysis(analysis);
      setIsPlayerAiLoading(false);
    };
    fetchPlayerAnalysis();
  }, [selectedPlayer]);

  useEffect(() => {
    const fetchAiTabAnalysis = async () => {
      if (!selectedAiMatch) return;
      setIsAiTabLoading(true);
      setAiTabAnalysis('');
      const data = await getMatchAnalysis(selectedAiMatch);
      setAiTabAnalysis(data.text);
      setIsAiTabLoading(false);
    };
    fetchAiTabAnalysis();
  }, [selectedAiMatch]);

  const openPlayerProfile = (id: string) => {
    const profile = MOCK_PLAYER_PROFILES[id];
    if (profile) setSelectedPlayer(profile);
  };

  const renderPlayerProfileModal = () => {
    if (!selectedPlayer) return null;
    return (
      <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4 animate-in fade-in duration-300">
        <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={() => setSelectedPlayer(null)}></div>
        <div className={`relative w-full max-w-md ${isDarkMode ? 'bg-[#020617]' : 'bg-white'} rounded-t-[40px] sm:rounded-[40px] border border-white/10 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col animate-in slide-in-from-bottom duration-500`}>
          <div className="relative h-40 bg-gradient-to-br from-[#00175F] to-[#E91E63] p-8 flex flex-col justify-end">
             <button onClick={() => setSelectedPlayer(null)} className="absolute top-6 right-6 p-2 rounded-full glass hover:bg-white/20 transition-all z-20"><X className="w-5 h-5 text-white" /></button>
             <div className="relative z-10 pb-2">
               <div className="flex items-center gap-2 mb-1">
                 <img src={selectedPlayer.flagUrl} alt={selectedPlayer.team} className="w-5 h-5 rounded-full object-contain" />
                 <p className="text-[#00D4BD] text-xs font-black uppercase tracking-[0.2em]">{selectedPlayer.role}</p>
               </div>
               <h2 className="oswald text-4xl font-black text-white leading-tight uppercase tracking-tight">{selectedPlayer.name}</h2>
             </div>
             <Trophy className="absolute top-4 left-4 w-32 h-32 text-white/5 -rotate-12 pointer-events-none" />
          </div>
          <div className={`flex-1 overflow-y-auto p-6 space-y-8 scrollbar-hide ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
            <div className="grid grid-cols-2 gap-3">
              {[
                { l: 'Matches', v: selectedPlayer.stats.t20iMatches },
                { l: 'Total Runs', v: selectedPlayer.stats.totalRuns },
                { l: 'Highest', v: selectedPlayer.stats.highestScore },
                { l: 'Strike Rate', v: selectedPlayer.stats.strikeRate, c: 'text-[#00D4BD]' }
              ].map((s, i) => (
                <div key={i} className="glass p-4 rounded-2xl border-white/5">
                  <span className={`text-[10px] ${isDarkMode ? 'text-white/30' : 'text-slate-400'} font-black uppercase tracking-widest block mb-1`}>{s.l}</span>
                  <span className={`text-xl font-black oswald ${s.c || (isDarkMode ? 'text-white' : 'text-slate-900')}`}>{s.v}</span>
                </div>
              ))}
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-[#E91E63]" />
                <h3 className={`text-xs font-black uppercase tracking-widest ${isDarkMode ? 'text-white/60' : 'text-slate-500'}`}>AI Scouting Report</h3>
              </div>
              <div className="relative glass p-5 rounded-2xl border-l-4 border-[#E91E63]">
                {isPlayerAiLoading ? (
                  <div className="space-y-2 py-2">
                    <div className={`h-3 ${isDarkMode ? 'bg-white/5' : 'bg-slate-100'} rounded w-full animate-pulse`}></div>
                    <div className={`h-3 ${isDarkMode ? 'bg-white/5' : 'bg-slate-100'} rounded w-4/5 animate-pulse`}></div>
                  </div>
                ) : (
                  <p className={`text-sm leading-relaxed font-medium italic ${isDarkMode ? 'text-white/80' : 'text-slate-600'}`}>
                    "{playerAiAnalysis}"
                  </p>
                )}
              </div>
            </div>
          </div>
          <div className="p-6 bg-white/5 border-t border-white/5">
            <button onClick={() => setSelectedPlayer(null)} className="w-full py-4 rounded-2xl icc-gradient text-xs font-black uppercase tracking-[0.2em] text-white shadow-xl transition-transform active:scale-95">Close Profile</button>
          </div>
        </div>
      </div>
    );
  };

  const renderHome = () => (
    <div className="space-y-6 pb-28">
      {/* MiniMax / Scorecard Section */}
      <div className="relative overflow-hidden rounded-[32px] shadow-2xl transition-all duration-500">
        <div className="absolute inset-0 icc-gradient opacity-100"></div>
        <div className={`relative bg-slate-900/40 dark:bg-[#00175F]/50 backdrop-blur-2xl rounded-[32px] transition-all duration-500 overflow-hidden ${isMiniView ? 'p-4' : 'p-6'}`}>
          <div className="flex justify-between items-center mb-4 relative z-10">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-white/10 p-1.5 flex items-center justify-center border border-white/20">
                <Trophy className="w-full h-full text-[#E91E63]" />
              </div>
              <div className="flex flex-col">
                <span className="bg-red-500 text-white text-[8px] font-black px-1.5 py-0.5 rounded-sm animate-pulse uppercase tracking-widest w-fit">Live</span>
                <span className="text-white/50 text-[8px] font-black uppercase tracking-widest mt-0.5">T20WC-26</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
               <button 
                onClick={() => setIsMiniView(!isMiniView)} 
                className="p-2 rounded-xl glass hover:bg-white/20 transition-all text-white/70 hover:text-white border border-white/10"
                title={isMiniView ? "Maximize view" : "Minimize view"}
              >
                {isMiniView ? <Maximize2 className="w-4 h-4" /> : <Minimize2 className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {!isMiniView ? (
            <div className="space-y-6 relative z-10 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <div className="flex justify-between items-center px-2">
                <div className="flex flex-col items-center gap-3">
                  <div className="w-16 h-16 rounded-full glass p-2 border border-white/20 shadow-lg"><img src={selectedMatch.team1.flagUrl} className="w-full h-full object-contain" /></div>
                  <span className="oswald text-white text-lg font-bold tracking-wider">{selectedMatch.team1.shortName}</span>
                </div>
                <div className="text-center">
                  <div className="oswald text-6xl text-white font-black leading-none tracking-tighter drop-shadow-xl">
                    {selectedMatch.team1.score}<span className="text-white/30 text-3xl font-medium">/{selectedMatch.team1.wickets}</span>
                  </div>
                  <div className="mt-3 inline-flex px-3 py-1 bg-white/10 rounded-full border border-white/5">
                    <span className="text-[10px] font-black text-[#00D4BD] uppercase tracking-[0.1em]">{selectedMatch.team1.overs} Overs Done</span>
                  </div>
                </div>
                <div className="flex flex-col items-center gap-3 opacity-60">
                  <div className="w-16 h-16 rounded-full glass p-2 border border-white/10"><img src={selectedMatch.team2.flagUrl} className="w-full h-full object-contain grayscale" /></div>
                  <span className="oswald text-white text-lg font-bold tracking-wider">{selectedMatch.team2.shortName}</span>
                </div>
              </div>
              <div className="pt-6 border-t border-white/10 flex justify-between items-end">
                <div className="flex items-center gap-2">
                  <MapPin className="w-3 h-3 text-white/30" />
                  <span className="text-[11px] font-bold text-white/70">{selectedMatch.venue.split(',')[0]}</span>
                </div>
                <div className="text-right">
                  <p className="text-[#00D4BD] text-[10px] font-black uppercase tracking-widest">{selectedMatch.summary}</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-between px-2 py-2 animate-in slide-in-from-top-4 duration-500 relative z-10">
              <div className="flex items-center gap-4">
                <div className="flex -space-x-3">
                   <div className="w-10 h-10 rounded-full border-2 border-white/20 bg-slate-800 p-1.5 shadow-xl transition-transform hover:-translate-x-1">
                    <img src={selectedMatch.team1.flagUrl} className="w-full h-full object-contain" />
                   </div>
                   <div className="w-10 h-10 rounded-full border-2 border-white/20 bg-slate-800 p-1.5 shadow-xl z-10 transition-transform hover:translate-x-1">
                    <img src={selectedMatch.team2.flagUrl} className="w-full h-full object-contain grayscale" />
                   </div>
                </div>
                <div className="flex flex-col">
                  <div className="oswald text-white font-black text-2xl leading-none">
                    {selectedMatch.team1.score}<span className="text-white/30 text-sm ml-1 font-bold">/{selectedMatch.team1.wickets}</span>
                  </div>
                  <span className="text-[9px] font-black text-[#00D4BD] uppercase tracking-widest mt-1">{selectedMatch.team1.overs} OV</span>
                </div>
              </div>
              <div className="flex flex-col items-end">
                <div className="flex items-center gap-1.5">
                  <span className="oswald text-white text-sm font-bold tracking-widest">{selectedMatch.team1.shortName}</span>
                  <span className="text-white/20 text-[10px] font-black uppercase">vs</span>
                  <span className="oswald text-white/50 text-sm font-bold tracking-widest">{selectedMatch.team2.shortName}</span>
                </div>
                <span className="text-[8px] font-black text-white/30 uppercase tracking-[0.2em] mt-1">{selectedMatch.round}</span>
              </div>
            </div>
          )}
          {/* Subtle decoration */}
          <div className="absolute bottom-0 right-0 p-2 opacity-5 pointer-events-none transform translate-x-4 translate-y-4">
            <Trophy className="w-24 h-24 text-white" />
          </div>
        </div>
      </div>

      {/* Live Batters Display - Focus on Name and Score */}
      <div className="grid grid-cols-2 gap-4">
        {MOCK_BATTERS.slice(0, 2).map((player) => (
          <div key={player.id} className="glass rounded-[28px] p-5 flex flex-col items-center border border-white/5 relative overflow-hidden group cursor-pointer" onClick={() => openPlayerProfile(player.id)}>
             <div className="absolute top-4 right-4">
               {player.isStriker && <Circle className="w-2.5 h-2.5 text-[#00D4BD] fill-[#00D4BD] animate-pulse" />}
             </div>
             
             <div className="w-full text-center space-y-1 mb-2">
               <span className={`text-[9px] font-black uppercase tracking-[0.2em] ${isDarkMode ? 'text-white/30' : 'text-slate-400'}`}>Batter</span>
               <h3 className={`oswald text-xl font-black leading-tight truncate w-full ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                 {player.name.toUpperCase()}
               </h3>
             </div>

             <div className="flex items-baseline gap-1 mt-auto">
               <span className="oswald text-4xl font-black text-[#E91E63]">{player.runs}</span>
               <span className="text-xs font-bold opacity-30">({player.balls})</span>
             </div>

             <div className="mt-2 py-1 px-3 bg-white/5 rounded-full flex items-center gap-1.5">
               <Zap className="w-3 h-3 text-[#00D4BD]" />
               <span className="text-[10px] font-black text-[#00D4BD] tracking-widest uppercase">{player.sr} SR</span>
             </div>
             
             {/* Dynamic background glow */}
             <div className="absolute -bottom-10 -right-10 w-24 h-24 bg-[#E91E63]/5 rounded-full blur-2xl"></div>
          </div>
        ))}
      </div>

      {/* AI Strategy Insights */}
      <div className={`glass rounded-3xl p-5 border-l-4 border-[#E91E63] relative overflow-hidden transition-all hover:bg-white/5`}>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <BrainCircuit className="w-4 h-4 text-[#E91E63]" />
            <span className={`text-[11px] font-black uppercase tracking-widest ${isDarkMode ? 'opacity-50' : 'opacity-70'}`}>Strategic AI Insight</span>
          </div>
          <div className="flex items-center gap-1">
             <div className="w-1 h-1 rounded-full bg-[#E91E63] animate-pulse"></div>
             <span className="text-[8px] font-black text-[#E91E63] uppercase">Powered by Gemini</span>
          </div>
        </div>
        <p className={`text-sm leading-relaxed font-medium italic ${isDarkMode ? 'text-white/90' : 'text-slate-600'}`}>
          {isAiLoading ? "Processing patterns..." : aiInsight}
        </p>
      </div>

      {/* Performance Tracker Table */}
      <div className="glass rounded-3xl overflow-hidden border border-white/5">
        <div className="bg-white/5 px-5 py-4 border-b border-white/5 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Activity className="w-3.5 h-3.5 text-[#00D4BD]" />
            <span className={`text-xs font-black uppercase tracking-widest ${isDarkMode ? 'opacity-60' : 'opacity-80'}`}>Performance Tracker</span>
          </div>
          <button className="text-[9px] font-black text-[#E91E63] uppercase tracking-widest flex items-center gap-1">
            Live Stream <PlayCircle className="w-3 h-3" />
          </button>
        </div>
        <div className="p-4">
          <table className="w-full">
            <tbody className="divide-y divide-white/5">
              {MOCK_BATTERS.map((b, i) => (
                <tr key={i} className="group cursor-pointer hover:bg-white/5 transition-all" onClick={() => openPlayerProfile(b.id)}>
                  <td className="py-4">
                    <div className="flex flex-col">
                      <span className={`text-sm font-bold group-hover:text-[#00D4BD] transition-colors ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                        {b.name.toUpperCase()}{b.isStriker ? '*' : ''}
                      </span>
                      <span className="text-[9px] font-black opacity-30 uppercase tracking-widest">Active Batter</span>
                    </div>
                  </td>
                  <td className="py-4 text-center">
                    <span className={`text-sm font-black ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{b.runs}</span>
                    <span className="text-[10px] opacity-40 ml-1">({b.balls})</span>
                  </td>
                  <td className="py-4 text-right">
                    <span className="bg-white/5 px-2 py-1 rounded-lg text-[10px] font-black text-[#00D4BD] border border-[#00D4BD]/20">{b.sr} SR</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderAiTab = () => (
    <div className="space-y-6 pb-28 animate-in fade-in duration-500">
      <div className="px-1">
        <h2 className={`text-2xl font-black uppercase tracking-tight ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>AI Strategy Hub</h2>
        <p className="text-[10px] text-[#00D4BD] font-black uppercase tracking-widest">Predictive Match Intelligence</p>
      </div>
      <div className="relative glass rounded-[32px] overflow-hidden border border-white/10 p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-[#E91E63]/20 border border-[#E91E63]/30 shadow-lg shadow-[#E91E63]/10">
              <BrainCircuit className="w-5 h-5 text-[#E91E63]" />
            </div>
            <div className="flex flex-col">
              <span className={`text-[9px] font-black uppercase tracking-widest opacity-40`}>Analysis Target</span>
              <span className={`text-xs font-bold uppercase tracking-tight ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                {selectedAiMatch ? `${selectedAiMatch.team1.shortName} vs ${selectedAiMatch.team2.shortName}` : "Match Not Selected"}
              </span>
            </div>
          </div>
          {isAiTabLoading && <Loader2 className="w-5 h-5 text-[#E91E63] animate-spin" />}
        </div>
        <div className="min-h-[140px] flex items-center justify-center p-2">
          {isAiTabLoading ? (
            <div className="flex flex-col items-center gap-3">
              <Loader2 className="w-8 h-8 animate-spin text-[#E91E63]" />
              <span className="text-[9px] font-black uppercase tracking-widest opacity-30 animate-pulse">Consulting Gemini AI...</span>
            </div>
          ) : (
            <p className={`text-sm leading-relaxed italic font-medium text-center ${isDarkMode ? 'text-white/80' : 'text-slate-600'}`}>
              {aiTabAnalysis || "Select a historical or live match from the list below to generate a deep strategic situation report."}
            </p>
          )}
        </div>
        {aiTabAnalysis && (
          <div className="mt-4 pt-4 border-t border-white/5 flex justify-center">
            <button className="text-[9px] font-black text-[#00D4BD] uppercase tracking-widest flex items-center gap-1.5 hover:scale-105 transition-transform">
              <ShieldCheck className="w-3 h-3" /> Report Authenticated
            </button>
          </div>
        )}
      </div>
      
      <div className="space-y-3">
        <h3 className={`text-[10px] font-black uppercase tracking-[0.2em] px-1 ${isDarkMode ? 'opacity-40' : 'opacity-60'}`}>Available Matches</h3>
        {MOCK_MATCHES.filter(m => m.status !== MatchStatus.UPCOMING).map(m => (
          <button 
            key={m.id} 
            onClick={() => setSelectedAiMatch(m)} 
            className={`w-full text-left glass rounded-[24px] p-5 border transition-all flex items-center justify-between group ${selectedAiMatch?.id === m.id ? 'border-[#E91E63] bg-[#E91E63]/5 ring-1 ring-[#E91E63]/30' : 'border-white/5 hover:border-white/20'}`}
          >
            <div className="flex items-center gap-4">
              <div className="flex -space-x-3 transition-transform group-hover:scale-105">
                <div className="w-10 h-10 rounded-full border border-white/20 bg-slate-800 p-1.5 shadow-lg overflow-hidden">
                  <img src={m.team1.flagUrl} className="w-full h-full object-contain" />
                </div>
                <div className="w-10 h-10 rounded-full border border-white/20 bg-slate-800 p-1.5 shadow-lg z-10 overflow-hidden">
                  <img src={m.team2.flagUrl} className="w-full h-full object-contain grayscale" />
                </div>
              </div>
              <div className="flex flex-col">
                <span className={`text-xs font-black uppercase tracking-tight ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{m.team1.shortName} vs {m.team2.shortName}</span>
                <span className={`text-[9px] font-bold uppercase tracking-widest opacity-40`}>{m.round}</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
               {m.status === MatchStatus.LIVE && <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>}
               <ChevronRight className={`w-4 h-4 transition-transform group-hover:translate-x-1 ${selectedAiMatch?.id === m.id ? 'text-[#E91E63]' : 'opacity-20'}`} />
            </div>
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <div className={`min-h-screen max-w-md mx-auto relative px-5 pt-8 transition-colors duration-500 ${isDarkMode ? 'bg-[#020617]' : 'bg-slate-50 text-slate-900'}`}>
      <header className="flex justify-between items-center mb-10 relative z-20">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl icc-gradient flex items-center justify-center shadow-[0_8px_30px_rgba(233,30,99,0.2)] border border-white/20">
            <Trophy className="text-white w-7 h-7" />
          </div>
          <div>
            <h1 className="oswald text-2xl font-black tracking-tight leading-none uppercase">
              WC <span className="text-[#E91E63]">2026</span>
            </h1>
            <div className="flex items-center gap-1 mt-1">
              <div className="w-1.5 h-1.5 rounded-full bg-[#00D4BD] animate-pulse"></div>
              <p className="text-[9px] opacity-40 uppercase tracking-[0.2em] font-black">Pulse Dashboard</p>
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => setIsDarkMode(!isDarkMode)} 
            className={`p-3 rounded-2xl glass hover:bg-white/10 transition-all border border-white/10 ${!isDarkMode ? 'shadow-lg shadow-slate-200' : ''}`}
            title="Toggle Dark/Light Mode"
          >
            {isDarkMode ? <Sun className="w-5 h-5 text-yellow-400" /> : <Moon className="w-5 h-5 text-blue-600" />}
          </button>
          <button className="p-3 rounded-2xl glass relative border border-white/10">
            <Bell className="w-5 h-5 opacity-60" />
            <span className="absolute top-3 right-3 w-2.5 h-2.5 bg-[#E91E63] rounded-full border-2 border-inherit"></span>
          </button>
        </div>
      </header>

      <main className="relative z-10">
        {activeTab === 'home' && renderHome()}
        {activeTab === 'matches' && (
          <div className="flex flex-col items-center justify-center h-[60vh] text-center space-y-4 animate-in fade-in zoom-in duration-500">
            <Calendar className="w-16 h-16 opacity-10 mb-2" />
            <h2 className="text-xl font-black uppercase tracking-tight opacity-40">Schedule Service</h2>
            <p className="text-xs opacity-30 font-medium px-12">Dynamic T20 World Cup fixtures are currently being synchronized from official ICC servers.</p>
          </div>
        )}
        {activeTab === 'ai' && renderAiTab()}
        {activeTab === 'table' && (
          <div className="flex flex-col items-center justify-center h-[60vh] text-center space-y-4 animate-in fade-in zoom-in duration-500">
            <BarChart3 className="w-16 h-16 opacity-10 mb-2" />
            <h2 className="text-xl font-black uppercase tracking-tight opacity-40">Standings Sync</h2>
            <p className="text-xs opacity-30 font-medium px-12">Real-time group stage points and net run rate calculations are in progress.</p>
          </div>
        )}
      </main>

      {renderPlayerProfileModal()}

      <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto px-6 pb-8 pt-4 bg-gradient-to-t from-inherit via-inherit to-transparent z-50">
        <div className="glass rounded-[32px] px-2 py-2 flex items-center justify-around shadow-[0_20px_60px_rgba(0,0,0,0.5)] border-white/10 transition-colors">
          {[
            { id: 'home', icon: <Zap />, label: 'Pulse' },
            { id: 'matches', icon: <Calendar />, label: 'Games' },
            { id: 'table', icon: <BarChart3 />, label: 'Table' },
            { id: 'ai', icon: <BrainCircuit />, label: 'AI' }
          ].map(t => (
            <button 
              key={t.id} 
              onClick={() => setActiveTab(t.id as any)} 
              className={`relative flex flex-col items-center justify-center w-16 h-14 rounded-3xl transition-all duration-300 ${activeTab === t.id ? 'bg-[#E91E63]/10 text-[#E91E63]' : 'opacity-40 grayscale hover:opacity-100 hover:bg-white/5'}`}
            >
              <div className={`transition-all ${activeTab === t.id ? 'scale-110 -translate-y-0.5' : ''}`}>
                {React.cloneElement(t.icon as any, { className: 'w-5 h-5' })}
              </div>
              {activeTab === t.id && (
                <span className="text-[8px] font-black uppercase tracking-[0.1em] mt-1 animate-in slide-in-from-bottom-1">
                  {t.label}
                </span>
              )}
              {activeTab === t.id && (
                <div className="absolute -top-1 w-1 h-1 bg-[#E91E63] rounded-full shadow-[0_0_8px_#E91E63]"></div>
              )}
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
};

export default App;
