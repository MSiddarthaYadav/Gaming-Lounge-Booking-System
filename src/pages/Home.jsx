import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import "./Home.css";
import Footer from "../components/Footer";

function Home() {
  const navigate = useNavigate();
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

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (user && user.username && user.role !== 'admin') {
      const promoKey = `promo_notified_${user.username}`;
      if (!localStorage.getItem(promoKey)) {
        let userNotifs = JSON.parse(localStorage.getItem(`notifications_${user.username}`)) || [];
        userNotifs.unshift({
          id: Date.now() + Math.random(),
          message: "🎁 Special Offer! Use code GAME10 for 10% OFF.",
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          read: false
        });
        localStorage.setItem(`notifications_${user.username}`, JSON.stringify(userNotifs));
        localStorage.setItem(promoKey, "true");
        window.dispatchEvent(new Event("notificationsUpdated"));
      }
    }
  }, []);

  return (
    <>
      <Navbar toggleSidebar={toggleSidebar} />
      <div className="page-layout">
        <Sidebar isOpen={isSidebarOpen} />
        <main className="home container main-content">
        <section className="hero">
          <div className="hero-left">
            <span className="eyebrow">Premium Gaming Lounge</span>
            <h1>Enter the Ultimate GameSphere Experience</h1>
            <p>
              Reserve elite rigs, join immersive VR sessions, and enjoy a sleek lounge designed for serious players and weekend challengers.
            </p>
            <div className="hero-buttons">
              <button onClick={() => navigate("/book")}>Reserve Now</button>
              <button className="secondary" onClick={() => navigate("/my")}>My Reservations</button>
            </div>
          </div>

          <div className="hero-right">
            <div className="hero-card-image">
              <img
                src="https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1000&q=80"
                alt="Gaming lounge"
              />
              <div className="hero-badge">Live Lounge Access</div>
            </div>
          </div>
        </section>

        <section className="stat-grid">
          <div className="stat-card">
            <strong>50+</strong>
            <h3>Reserved Sessions</h3>
            <p>Fast booking for popular rigs and group play slots.</p>
          </div>
          <div className="stat-card">
            <strong>4.9</strong>
            <h3>Member Rating</h3>
            <p>Trusted by players for premium equipment and service.</p>
          </div>
          <div className="stat-card">
            <strong>8</strong>
            <h3>Gaming Zones</h3>
            <p>From consoles to VR and racing, each zone is curated to impress.</p>
          </div>
        </section>

        <section className="section">
          <div className="section-title">
            <div>
              <h2>Gaming Zones</h2>
              <p>Choose the perfect experience for your session with premium hardware and modern lounge comfort.</p>
            </div>
          </div>

          <div className="grid features-grid">
            <div className="feature-card">
              <h3>🎮 PS5 Arena</h3>
              <p>Ultra-responsive consoles with premium headsets and immersive sound.</p>
              <img src="https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=1000&q=80" alt="PS5 Arena" />
            </div>
            <div className="feature-card">
              <h3>🕶 VR Zone</h3>
              <p>Step into rich worlds with comfort and performance-first equipment.</p>
              <img src="https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?auto=format&fit=crop&w=1000&q=80" alt="VR Zone" />
              </div>
    
            <div className="feature-card">
              <h3>🖥 Gaming PCs</h3>
            <p>High-end RTX builds tuned for smooth competitive play and immersive visuals.</p>
            <img src="https://images.unsplash.com/photo-1598550476439-6847785fcea6?auto=format&fit=crop&w=1000&q=80" alt="Gaming PC" />
            </div>
            <div className="feature-card">
              <h3>🏎 Racing Sims</h3>
              <p>Feel the track with motion rigs, realistic pedals, and precision controls.</p>
            <img src="https://images.openai.com/static-rsc-4/OoZJ8ueeAWzMm4JceCuZPK00moHmmLhmHoSgYKrorRlIYnoQ97OwFRi7LlKVvoq9obkdPwoVnbJpfnrCkilioMCX2ehyxOV6gQMAJexbCUirkNJce3r8iVkqx3j63uz34DO9bW1F2mZbjw80QxgsEv4zBaLD6RqzYKDq7GmDW0tROOZbO8KfqO6lrlVWBYGO?purpose=fullsize" alt="Racing Simulator" />
            </div>
             <div className="feature-card">
              <h3>🎯 Arcade Zone</h3>
              <p>Classic and modern arcade machines for quick, fun gameplay sessions.</p>
              <img src="https://images.openai.com/static-rsc-4/HMr_A5x4ZawSILv1m-oGHcRE7DIIrH8XoTx4waN8TMXddhOOHGgI6yRSfoDnA4-ZlVnsAPXNidw6FPAinXmFSvVOdD2u4KIk0ztaAZkw5sa4brA4cTVcTM9WWvHcsLsPDCWMbreEyIRg7SMMkrTDTbsSPJKxdPNclNyujP8V6fZFhCIwLcA9XGBNqDXTs6n3?purpose=fullsize" alt="Arcade Gaming" />
            </div>
             <div className="feature-card">
              <h3>🎧 Streaming Booth</h3>
              <p>Private setups for gamers to stream, record, and create content.</p>
              <img src="https://images.openai.com/static-rsc-4/IAuXO54ItpIVuRQn9n95Ll_NEVsicF22YtnuTXwL6QwXCb82c6GDTIKl3Ko0F_SBNHz_8MUs8TUQ9KEREDHozGiKrdSV9UIF24m8B_sGj4b11zFyEwcB2Usjgt56C2WkP-ztVvg1-4RxgVR0WIp-sORKkKS8vkaW69ejvgvRFA3gdQNvPjJKI5lkbUb4g3lc?purpose=fullsize" alt="Streaming Setup" />
            </div>
             <div className="feature-card">
              <h3>🧠 Esports Arena</h3>
              <p>Tournament-ready setups designed for competitive multiplayer gaming.</p>
              <img src="https://images.openai.com/static-rsc-4/2dhYKkNFujGPmP-UjWShOrmLR7OxGjmuJo2WIGVSccEA5b37T09TWFk3xCB-GRK64HeApDi3xsoBsYLG-zFCc3vQxzQayMI8JvQDPFHGF94n6MRYXRfhY2vNBaI5w05wr87sZUdwKbMdetr51fWUlUEQhw92vak6x6fFQb77drjZn0yYNimARVrVbZ_MWUVq?purpose=fullsize" alt="Esports Arena" />
            </div>
             <div className="feature-card">
              <h3>👥 Party Gaming Room</h3>
              <p>Group-friendly gaming space for friends, events, and celebrations.</p>
              <img src="https://images.openai.com/static-rsc-4/E4ciUWbyhbCuZSL7q1-xrrQcyygvWBuzXsUXa_MfP75VKOtt1KrY3PUCYOVEcERa6vykvWp62EFTJGZ8PudLvKa9lAy4r-Q9kFfoNfwpoN7QG4DfRG_sU8JV2NQ7FaZ9Gd28fyzWlKkYrAEcYkU3ojJDhvxWSoT45EnC_B0HokL3satLXUU9VhWwwi7WVbHe?purpose=fullsize" alt="Gaming Party Room" />
            </div>
          </div>
        </section>

        <section className="section story-grid">
          <div className="story-card">
            <h2>Why choose GameSphere?</h2>
            <p>
              GameSphere blends premium hardware, crisp lounge design, and seamless bookings so every visit feels polished and exciting.
            </p>
            <div className="info-block">
              <div className="info-item">
                <strong>Fast booking</strong>
                <span>Reserve your slot in seconds.</span>
              </div>
              <div className="info-item">
                <strong>Premium spaces</strong>
                <span>Comfortable setups that keep you focused.</span>
              </div>
              <div className="info-item">
                <strong>Social lounge</strong>
                <span>Meet friends and join weekly challenges.</span>
              </div>
            </div>
          </div>

          <div className="story-image-container">
            <img 
              src="https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?auto=format&fit=crop&w=1000&q=80" 
              alt="Social Gaming Lounge Setup" 
            />
            <div className="story-image-badge">
              <span className="pulse-dot"></span>
              Lounge is Active
            </div>
          </div>
        </section>

        <section className="cta">
          <div>
            <h2>Ready to level up?</h2>
            <p>Book your next session and experience a modern lounge crafted for gaming excellence.</p>
          </div>
          <button onClick={() => navigate("/book")}>Reserve Your Slot</button>
        </section>

        <Footer />
      </main>
      </div>
    </>
  );
}

export default Home;
