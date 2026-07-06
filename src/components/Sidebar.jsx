import { useState, useEffect } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { 
  FaGamepad, 
  FaVrCardboard, 
  FaDesktop, 
  FaCar, 
  FaGhost, 
  FaHeadphones, 
  FaTrophy,
  FaUsers,
  FaFileSignature
} from "react-icons/fa";
import "./Sidebar.css";
import { DEFAULT_GAME_DB } from "../pages/GamePage";

function Sidebar({ isOpen }) {
  const [sidebarGames, setSidebarGames] = useState({});
  const location = useLocation();

  useEffect(() => {
    // Always load from the updated hardcoded DB
    setSidebarGames(DEFAULT_GAME_DB);
    localStorage.setItem("gameDB", JSON.stringify(DEFAULT_GAME_DB));
  }, []);

  const getIcon = (id) => {
    switch (id) {
      case "ps5-arena": return <FaGamepad />;
      case "vr-zone": return <FaVrCardboard />;
      case "gaming-pcs": return <FaDesktop />;
      case "racing-sims": return <FaCar />;
      case "arcade-zone": return <FaGhost />;
      case "streaming-booth": return <FaHeadphones />;
      case "esports-arena": return <FaTrophy />;
      case "party-room": return <FaUsers />;
      case "terms": return <FaFileSignature />;
      default: return <FaGamepad />;
    }
  };

  const user = JSON.parse(localStorage.getItem("user")) || {};
  const isAdmin = user.role === "admin";

  return (
    <aside className={`gaming-sidebar ${isOpen ? "open" : "closed"}`}>
      <span className="sidebar-eyebrow">Lounge Library</span>
      <nav className="sidebar-nav">
        {Object.entries(sidebarGames).map(([id, game]) => (
          <NavLink
            key={id}
            to={`/game/${id}`}
            className={({ isActive }) => (isActive ? "sidebar-link active" : "sidebar-link")}
          >
            <span className="sidebar-icon">{getIcon(id)}</span>
            <span className="sidebar-text">{game.title}</span>
          </NavLink>
        ))}

        {isAdmin && (
          <>
            <span className="sidebar-eyebrow" style={{ marginTop: '1.5rem', display: 'block' }}>Admin Tools</span>
            <Link to="/admin/games" className={`sidebar-link ${location.pathname === '/admin/games' ? 'active' : ''}`}>
              <span className="sidebar-icon">⚙️</span>
              <span className="sidebar-text">Manage Games</span>
            </Link>
          </>
        )}

        <NavLink to="/terms" className={({ isActive }) => (isActive ? "sidebar-link active" : "sidebar-link")} style={{ marginTop: '2rem' }}>
          <span className="sidebar-icon">{getIcon("terms")}</span>
          <span className="sidebar-text">Terms & Conditions</span>
        </NavLink>
      </nav>
    </aside>
  );
}

export default Sidebar;