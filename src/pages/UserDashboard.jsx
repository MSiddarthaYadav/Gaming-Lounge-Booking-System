import { useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { Link } from "react-router-dom";
import "./UserDashboard.css";
import Footer from "../components/Footer";

const CARDS = [
  {
    id: "reserve",
    icon: "🎮",
    tag: "PLAY",
    title: "Reserve Session",
    desc: "Choose a zone, pick a slot, and lock in your setup.",
    accent: "cyan",
    links: [{ to: "/book", label: "Reserve Now", primary: true }],
  },
  {
    id: "reservations",
    icon: "📋",
    tag: "TRACK",
    title: "My Reservations",
    desc: "Check your upcoming sessions and approval status.",
    accent: "purple",
    links: [{ to: "/my", label: "View Sessions", primary: false }],
  },
  {
    id: "food",
    icon: "🍕",
    tag: "FUEL",
    title: "Food & Drinks",
    desc: "Order snacks and energy drinks directly to your setup.",
    accent: "orange",
    links: [
      { to: "/food", label: "Order Food", primary: true },
      { to: "/cart", label: "View Cart", primary: false },
    ],
  },
];

function UserDashboard() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(() => {
    return localStorage.getItem("sidebarOpen") === "true";
  });

  const toggleSidebar = () => {
    setIsSidebarOpen((prev) => {
      const newState = !prev;
      localStorage.setItem("sidebarOpen", String(newState));
      return newState;
    });
  };

  return (
    <>
      <Navbar toggleSidebar={toggleSidebar} />
      <div className="page-layout">
        <Sidebar isOpen={isSidebarOpen} />
        <main className="user-dashboard container main-content">
        <div className="ambient-bg" aria-hidden="true">
          <div className="scanline" />
        </div>

        <section className="dashboard-hero">
          <div className="hero-badge">
            <span className="badge-dot" />
            PLAYER COMMAND CENTER
          </div>
          <h1 className="hero-title">
            <span className="title-game">Game</span>
            <span className="title-sphere">Sphere</span>
            <span className="title-sub">Lounge Dashboard</span>
          </h1>
          <p className="hero-desc">
            Reserve a new session, track your bookings, and jump back into your
            GameSphere lounge flow.
          </p>
          <div className="hero-stats">
            <div className="hstat">
              <span className="hstat-dot cyan" />
              <span>Zones Online</span>
            </div>
            <div className="hstat">
              <span className="hstat-dot purple" />
              <span>Sessions Active</span>
            </div>
            <div className="hstat">
              <span className="hstat-dot orange" />
              <span>Menu Live</span>
            </div>
          </div>
        </section>

        <section className="dashboard-grid">
          {CARDS.map((card, i) => (
            <article
              key={card.id}
              className={`dashboard-card accent-${card.accent}`}
              style={{ animationDelay: `${0.1 + i * 0.15}s` }}
            >
              <div className="card-glow" aria-hidden="true" />
              <div className="card-bar" />
              <div className="corner tl" aria-hidden="true" />
              <div className="corner tr" aria-hidden="true" />

              <div className="card-icon-wrap">
                <span className="card-icon">{card.icon}</span>
                <span className="card-tag">{card.tag}</span>
              </div>

              <div className="card-body">
                <h3 className="card-title">{card.title}</h3>
                <p className="card-desc">{card.desc}</p>
              </div>

              <div className="card-actions">
                {card.links.map((link) => (
                  <Link key={link.to} to={link.to}>
                    <button className={link.primary ? "btn-primary" : "btn-secondary"}>
                      {link.label}
                    </button>
                  </Link>
                ))}
              </div>

              <div className="card-shine" aria-hidden="true" />
            </article>
          ))}
        </section>

        <Footer />
        </main>
      </div>
    </>
  );
}

export default UserDashboard;
