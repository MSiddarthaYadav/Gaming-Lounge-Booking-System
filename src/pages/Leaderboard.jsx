import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import Footer from "../components/Footer";
import "./Leaderboard.css";

const TOP_PLAYERS = [
  { rank: 1, name: "Ninja_Assassin", points: "4,520 XP", trend: "up" },
  { rank: 2, name: "Faker_Pro", points: "4,100 XP", trend: "up" },
  { rank: 3, name: "ShadowSniper", points: "3,850 XP", trend: "down" },
  { rank: 4, name: "NeonDrifter", points: "3,620 XP", trend: "up" },
  { rank: 5, name: "GhostReaper", points: "3,100 XP", trend: "down" },
];

const RECENT_WINNERS = [
  { tournament: "FIFA Championship", winner: "FC_Masters", prize: "₹10,000" },
  { tournament: "Valorant LAN Finals", winner: "Team Falcons", prize: "₹100,000" },
  { tournament: "Mortal Kombat Clash", winner: "ScorpionKing", prize: "₹8,000" },
  { tournament: "F1 Time Trial", winner: "SpeedDemon99", prize: "Pro Wheel" },
];

const HIGH_SCORES = [
  { game: "Pacman Arcade", player: "ArcadeGod", score: "3,450,200" },
  { game: "Beat Saber", player: "Saber_Queen", score: "SS - 99.8%" },
  { game: "Need for Speed", player: "DriftKing", score: "1m 12s (Lap)" },
  { game: "CS2 Deathmatch", player: "AWP_Master", score: "85 Kills" },
];

const PLAYOFF_DATA = [
  {
    id: "valorant-lan",
    name: "Valorant LAN Finals",
    status: "Completed",
    q1: { team1: { name: "Team Falcons", score: 2, isWinner: true }, team2: { name: "Neon Strikers", score: 1, isWinner: false } },
    elim: { team1: { name: "Cyber Ninjas", score: 2, isWinner: true }, team2: { name: "Rogue Squad", score: 0, isWinner: false } },
    q2: { team1: { name: "Neon Strikers", score: 0, isWinner: false }, team2: { name: "Cyber Ninjas", score: 2, isWinner: true } },
    final: { team1: { name: "Team Falcons", score: 3, isWinner: true }, team2: { name: "Cyber Ninjas", score: 1, isWinner: false } },
    champion: "Team Falcons",
  },
  {
    id: "fifa-champ",
    name: "FIFA Championship",
    status: "Completed",
    q1: { team1: { name: "FC_Masters", score: 3, isWinner: true }, team2: { name: "Goal Diggers", score: 2, isWinner: false } },
    elim: { team1: { name: "Pitch Pirates", score: 1, isWinner: true }, team2: { name: "Red Devils", score: 0, isWinner: false } },
    q2: { team1: { name: "Goal Diggers", score: 2, isWinner: true }, team2: { name: "Pitch Pirates", score: 1, isWinner: false } },
    final: { team1: { name: "FC_Masters", score: 2, isWinner: true }, team2: { name: "Goal Diggers", score: 0, isWinner: false } },
    champion: "FC_Masters",
  },
  {
    id: "cs2-champ",
    name: "CS2 Championship",
    status: "Live",
    q1: { team1: { name: "AimBots", score: 2, isWinner: true }, team2: { name: "Team Falcons", score: 0, isWinner: false } },
    elim: { team1: { name: "Flashbangs", score: 2, isWinner: true }, team2: { name: "Rush B", score: 1, isWinner: false } },
    q2: { team1: { name: "Team Falcons", score: 2, isWinner: true }, team2: { name: "Flashbangs", score: 1, isWinner: false } },
    final: { team1: { name: "AimBots", score: "-", isWinner: false }, team2: { name: "Team Falcons", score: "-", isWinner: false } },
    champion: "TBD",
  },
  {
    id: "mk-clash",
    name: "Mortal Kombat Clash",
    status: "Completed",
    q1: { team1: { name: "ScorpionKing", score: 3, isWinner: true }, team2: { name: "SubZero_Pro", score: 2, isWinner: false } },
    elim: { team1: { name: "ShadowSniper", score: 3, isWinner: true }, team2: { name: "RaidenGod", score: 1, isWinner: false } },
    q2: { team1: { name: "SubZero_Pro", score: 1, isWinner: false }, team2: { name: "ShadowSniper", score: 3, isWinner: true } },
    final: { team1: { name: "ScorpionKing", score: 3, isWinner: true }, team2: { name: "ShadowSniper", score: 2, isWinner: false } },
    champion: "ScorpionKing",
  },
  {
    id: "bgmi-squad",
    name: "BGMI Squad Tournament",
    status: "Live",
    q1: { team1: { name: "Chicken Chasers", score: 1, isWinner: false }, team2: { name: "Erangel Kings", score: 2, isWinner: true } },
    elim: { team1: { name: "Pochinki Boys", score: 2, isWinner: true }, team2: { name: "Cyber Ninjas", score: 0, isWinner: false } },
    q2: { team1: { name: "Chicken Chasers", score: 2, isWinner: true }, team2: { name: "Pochinki Boys", score: 1, isWinner: false } },
    final: { team1: { name: "Erangel Kings", score: "-", isWinner: false }, team2: { name: "Chicken Chasers", score: "-", isWinner: false } },
    champion: "TBD",
  }
];

function Leaderboard() {
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(() => {
    return localStorage.getItem("sidebarOpen") === "true";
  });
  const [selectedTourneyId, setSelectedTourneyId] = useState(PLAYOFF_DATA[0].id);

  const toggleSidebar = () => {
    setIsSidebarOpen((prev) => {
      const newState = !prev;
      localStorage.setItem("sidebarOpen", String(newState));
      return newState;
    });
  };

  // Highlight the Tournaments sidebar link when viewing the Leaderboard
  useEffect(() => {
    const tourneyLink = document.querySelector('a[href="/tournaments"]');
    if (tourneyLink) {
      tourneyLink.classList.add('active');
    }
    return () => {
      if (tourneyLink) tourneyLink.classList.remove('active');
    };
  }, []);

  const currentTourney = PLAYOFF_DATA.find(t => t.id === selectedTourneyId);

  return (
    <>
      <Navbar toggleSidebar={toggleSidebar} />
      <div className="page-layout">
        <Sidebar isOpen={isSidebarOpen} />
        <main className="leaderboard-page container main-content">
          <header className="leaderboard-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px', flexWrap: 'wrap' }}>
              <button
                title="Back to Tournaments"
                onClick={() => navigate('/tournaments')} 
                style={{ background: 'rgba(56, 189, 248, 0.1)', color: '#38bdf8', border: '1px solid rgba(56, 189, 248, 0.3)', padding: '10px 14px', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', transition: 'all 0.2s' }}
                onMouseOver={(e) => e.currentTarget.style.background = 'rgba(56, 189, 248, 0.2)'}
                onMouseOut={(e) => e.currentTarget.style.background = 'rgba(56, 189, 248, 0.1)'}
              >
                &larr;
              </button>
              <div>
                <span className="eyebrow">Hall of Fame</span>
                <h1 style={{ margin: '5px 0' }}>Tournament Winners & Leaderboard</h1>
              </div>
            </div>
            <p style={{ marginTop: '15px' }}>Track the champions, explore playoff results, and see who dominates the high score charts.</p>
          </header>

          <section className="bracket-section">
            <div className="bracket-header-info">
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px', flexWrap: 'wrap' }}>
                <h2 style={{ borderLeft: 'none', paddingLeft: 0, margin: 0 }}>Tournament Bracket:</h2>
                <select 
                  className="tourney-select"
                  value={selectedTourneyId} 
                  onChange={e => setSelectedTourneyId(e.target.value)}
                >
                  {PLAYOFF_DATA.map(t => (
                    <option key={t.id} value={t.id}>{t.name}</option>
                  ))}
                </select>
              </div>
              <span className={`live-badge ${currentTourney.status.toLowerCase()}`}>
                <span className="pulse-dot"></span> {currentTourney.status}
              </span>
            </div>
            
            <div className="bracket-scroll-container">
              <div className="bracket-grid">
                
                <div className="bracket-match match-q1">
                  <div className="match-header">Qualifier 1</div>
                  <div className="match-body">
                    <div className={`team ${currentTourney.q1.team1.isWinner ? 'winner' : ''}`}><span>{currentTourney.q1.team1.name}</span> <span className="score">{currentTourney.q1.team1.score}</span></div>
                    <div className={`team ${currentTourney.q1.team2.isWinner ? 'winner' : ''}`}><span>{currentTourney.q1.team2.name}</span> <span className="score">{currentTourney.q1.team2.score}</span></div>
                  </div>
                </div>

                <div className="bracket-match match-elim">
                  <div className="match-header">Eliminator</div>
                  <div className="match-body">
                    <div className={`team ${currentTourney.elim.team1.isWinner ? 'winner' : ''}`}><span>{currentTourney.elim.team1.name}</span> <span className="score">{currentTourney.elim.team1.score}</span></div>
                    <div className={`team ${currentTourney.elim.team2.isWinner ? 'winner' : ''}`}><span>{currentTourney.elim.team2.name}</span> <span className="score">{currentTourney.elim.team2.score}</span></div>
                  </div>
                </div>

                <div className="bracket-match match-q2">
                  <div className="match-header">Qualifier 2</div>
                  <div className="match-body">
                    <div className={`team ${currentTourney.q2.team1.isWinner ? 'winner' : ''}`}><span>{currentTourney.q2.team1.name}</span> <span className="score">{currentTourney.q2.team1.score}</span></div>
                    <div className={`team ${currentTourney.q2.team2.isWinner ? 'winner' : ''}`}><span>{currentTourney.q2.team2.name}</span> <span className="score">{currentTourney.q2.team2.score}</span></div>
                  </div>
                </div>

                <div className={`bracket-match match-final ${currentTourney.status === 'Live' ? 'active-match' : ''}`}>
                  <div className="match-header">Grand Final</div>
                  <div className="match-body">
                    <div className={`team ${currentTourney.final.team1.isWinner ? 'winner' : ''}`}><span>{currentTourney.final.team1.name}</span> <span className="score">{currentTourney.final.team1.score}</span></div>
                    <div className={`team ${currentTourney.final.team2.isWinner ? 'winner' : ''}`}><span>{currentTourney.final.team2.name}</span> <span className="score">{currentTourney.final.team2.score}</span></div>
                  </div>
                </div>

                <div className="bracket-champion match-champ">
                  <div className="shine-effect"></div>
                  <div className="trophy">🏆</div>
                  <div className="champ-name">{currentTourney.champion}</div>
                  <div className="champion-sub">{currentTourney.champion === 'TBD' ? 'To Be Decided' : 'Tournament Champions'}</div>
                </div>

                <div className="conn conn-c2-r1"><span className="bracket-label top-label">To Grand Final</span></div>
                <div className="conn conn-c2-r2"><span className="bracket-label side-label">Loser drops to Q2</span></div>
                <div className="conn conn-c2-r3"></div>
                
                <div className="conn conn-c2-r5"><span className="bracket-label bottom-label">Winner to Q2</span></div>
                <div className="conn conn-c2-r4"></div>

                <div className="conn conn-c3-r1"></div>

                <div className="conn conn-c4-r1"></div>
                <div className="conn conn-c4-r2"></div>
                <div className="conn conn-c4-r3"></div>

                <div className="conn conn-c6-r3"></div>
              </div>
            </div>
          </section>

          <section className="leaderboard-stats-grid">
            <div className="leaderboard-card">
              <h3>👑 Top Players (Global XP)</h3>
              <div className="stats-list">
                {TOP_PLAYERS.map((player) => (
                  <div className="list-item" key={player.rank}>
                    <span className="rank-badge">#{player.rank}</span>
                    <span className="player-name">{player.name}</span>
                    <span className={`points ${player.trend}`}>{player.points}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="leaderboard-card">
              <h3>🏅 Tournament Winners</h3>
              <div className="stats-list">
                {RECENT_WINNERS.map((win, idx) => (
                  <div className="list-item" key={idx}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      <span className="tourney-name">{win.tournament}</span>
                      <span className="winner-name text-cyan">{win.winner}</span>
                    </div>
                    <span className="prize-tag">{win.prize}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="leaderboard-card">
              <h3>🔥 Highest Scores</h3>
              <div className="stats-list">
                {HIGH_SCORES.map((score, idx) => (
                  <div className="list-item" key={idx}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      <span className="tourney-name">{score.game}</span>
                      <span className="player-name">by {score.player}</span>
                    </div>
                    <span className="high-score-val">{score.score}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <Footer />
        </main>
      </div>
    </>
  );
}

export default Leaderboard;