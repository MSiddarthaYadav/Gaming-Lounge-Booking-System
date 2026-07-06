import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import "./GamePage.css";

export const DEFAULT_GAME_DB = {
  "ps5-arena": {
    title: "PS5 Arena",
    genre: "Console Gaming",
    description: "Experience ultra-responsive consoles paired with premium headsets and immersive soundscapes. The PS5 Arena is designed for both casual play and competitive living-room style gaming, featuring elite OLED displays that bring every detail to life.",
    cost: "₹299 / Hour per console",
    players: "1 - 4 Players",
    howToPlay: "Simply check-in at the front desk to retrieve your DualSense controllers. Settle into our plush gaming sofas, pick an available pod, and log in with your PSN account (or use our loaded guest accounts). Select from over 100+ top titles. It's the perfect setup for fighting games, sports, and casual co-op.",
    features: [
      "Stunning 4K HDR OLED Displays",
      "Pro-level DualSense Edge Controllers",
      "Pulse 3D Wireless Headsets",
      "Ergonomic, snack-friendly lounge seating"
    ],
    proTip: "Use the DualSense Edge back paddles for faster gear shifting in racing games or jump/slide combinations in shooters.",
    popularGames: ["EA Sports FC 24", "Tekken 8", "Spider-Man 2", "Call of Duty: MW3"],
    images: [
      "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?auto=format&fit=crop&w=1000&q=80"
    ]
  },
  "vr-zone": {
    title: "VR Zone",
    genre: "Virtual Reality",
    description: "Step into rich, boundless virtual worlds with our comfort and performance-first equipment. Slash beats, explore breathtaking galaxies, or fight off terrifying zombies in our fully tracked, room-scale VR setups.",
    cost: "₹599 / Hour per headset",
    players: "Single Player (Multiplayer across adjacent booths)",
    howToPlay: "Put on your VR headset, adjust the ergonomic straps for maximum comfort, and grab the motion controllers. A staff member will guide you through the safety boundary setup. Once inside the virtual lounge, simply point and click to launch into your chosen adventure.",
    features: [
      "Valve Index & Meta Quest 3 Headsets",
      "Optional Haptic Feedback Vests",
      "Spacious 10x10 ft safe play areas",
      "Rigorously sanitized after every use"
    ],
    proTip: "Adjust the IPD (Interpupillary Distance) slider on the bottom of the headset until the text becomes crystal clear before starting your session.",
    popularGames: ["Beat Saber", "Half-Life: Alyx", "Superhot VR", "Blade & Sorcery"],
    images: [
      "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1593508512255-86ab42a8e620?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1617802690992-15d93263d3a9?auto=format&fit=crop&w=1000&q=80"
    ]
  },
  "gaming-pcs": {
    title: "Gaming PCs",
    genre: "PC Gaming",
    description: "Unleash extreme framerates on our high-end RTX builds, meticulously tuned for smooth competitive play and breathtaking visuals. Perfect for 5v5 tactical shooters, MMO raids, or experiencing the latest AAA titles at absolute max settings.",
    cost: "₹249 / Hour",
    players: "1 Player per PC (Group seating available)",
    howToPlay: "Log into the PC using your GameSphere account to instantly access pre-installed launchers like Steam, Battle.net, and Epic Games. Connect your own peripherals if desired, or dominate with our provided premium mechanical keyboards and ultra-lightweight competitive mice.",
    features: [
      "NVIDIA RTX 4090 GPUs & Core i9 Processors",
      "Blazing fast 360Hz Esports Monitors",
      "Secretlab Premium Gaming Chairs",
      "Zero-latency Fiber-optic Gigabit Ethernet"
    ],
    proTip: "Press the dedicated DPI clutch button on the mouse to instantly drop sensitivity for precision sniper shots.",
    popularGames: ["Valorant", "Counter-Strike 2", "League of Legends", "Cyberpunk 2077"],
    images: [
      "https://images.unsplash.com/photo-1598550476439-6847785fcea6?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1587831990711-23ca6441447b?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1603481546238-487240415921?auto=format&fit=crop&w=1000&q=80"
    ]
  },
  "racing-sims": {
    title: "Racing Sims",
    genre: "Sim Racing",
    description: "Feel every bump of the track with our professional motion rigs, realistic load-cell pedals, and precision direct-drive controls. Ultra-wide curved screens wrap around your vision so you can hit the apex perfectly at every turn.",
    cost: "₹399 / Hour",
    players: "1 Player per simulator (Networked racing up to 8)",
    howToPlay: "Climb into the racing bucket seat and adjust the pedal distance to your height. Choose your dream car and track via the touch interface. Grab the direct-drive wheel and hold on tight—the hydraulic force feedback will simulate real G-forces when the starting lights go out.",
    features: [
      "Full 6-DOF Motion Simulator Rigs",
      "Direct Drive Wheels & Hydraulic Pedals",
      "49-inch Seamless Ultrawide Displays",
      "Premium titles: iRacing, Assetto Corsa, F1 23"
    ],
    proTip: "Don't death-grip the wheel! Relax your hands to better feel the subtle force feedback cues from the tires losing traction.",
    popularGames: ["F1 23", "Assetto Corsa Competizione", "iRacing", "Dirt Rally 2.0"],
    images: [
      "https://images.openai.com/static-rsc-4/OoZJ8ueeAWzMm4JceCuZPK00moHmmLhmHoSgYKrorRlIYnoQ97OwFRi7LlKVvoq9obkdPwoVnbJpfnrCkilioMCX2ehyxOV6gQMAJexbCUirkNJce3r8iVkqx3j63uz34DO9bW1F2mZbjw80QxgsEv4zBaLD6RqzYKDq7GmDW0tROOZbO8KfqO6lrlVWBYGO?purpose=fullsize",
      "https://images.unsplash.com/photo-1614200187524-dc4b892acf16?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1547394765-185e1e68f34e?auto=format&fit=crop&w=1000&q=80"
    ]
  },
  "arcade-zone": {
    title: "Arcade Zone",
    genre: "Retro & Modern Arcade",
    description: "Dive into a lively neon atmosphere filled with classic and modern arcade machines. Whether you want to beat high scores, master rhythm games, or challenge friends to retro brawlers, this zone provides quick, pure fun.",
    cost: "₹299 / Hour (All-Access Play)",
    players: "1 - 4 Players depending on cabinet",
    howToPlay: "No quarters or tokens needed! Your GameSphere wristband grants you unlimited free play during your booked time. Just tap your band on the glowing reader at any cabinet to start your session instantly.",
    features: [
      "High-energy Rhythm Games (DDR, Pump It Up)",
      "Premium Fighting Game Cabinets",
      "Retro Classics (Pac-Man, Donkey Kong, Galaga)",
      "Multiplayer Brawlers and Light Gun Shooters"
    ],
    proTip: "For rhythm games, focus your eyes on the center-top of the screen rather than tracking individual notes down to the hit-zone.",
    popularGames: ["Pac-Man Battle Royale", "Street Fighter III: 3rd Strike", "Dance Dance Revolution", "Time Crisis"],
    images: [
      "https://images.openai.com/static-rsc-4/HMr_A5x4ZawSILv1m-oGHcRE7DIIrH8XoTx4waN8TMXddhOOHGgI6yRSfoDnA4-ZlVnsAPXNidw6FPAinXmFSvVOdD2u4KIk0ztaAZkw5sa4brA4cTVcTM9WWvHcsLsPDCWMbreEyIRg7SMMkrTDTbsSPJKxdPNclNyujP8V6fZFhCIwLcA9XGBNqDXTs6n3?purpose=fullsize",
      "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1000&q=80"
    ]
  },
  "streaming-booth": {
    title: "Streaming Booth",
    genre: "Content Creation",
    description: "Fully private, acoustically treated setups designed specifically for gamers to stream, record, and create content. Armed with ring lights, green screens, and top-tier broadcasting hardware, your production quality will soar.",
    cost: "₹499 / Hour",
    players: "1 - 2 Creators",
    howToPlay: "Step inside and plug in your streaming key, or log directly into OBS Studio. Our dual-PC setup handles the heavy lifting by separating gaming performance from video encoding. Adjust your lighting, set your camera angles, and go live to your audience without a hint of background noise.",
    features: [
      "Dedicated Dual-PC Streaming Architecture",
      "Professional Acoustically Treated Walls",
      "4K Mirrorless Cameras with perfect lighting",
      "GoXLR Audio Mixers & Shure SM7B Microphones"
    ],
    proTip: "Use the Stream Deck's built-in vocal effects to engage your chat during intense moments. The bleep-censor button is also mapped for quick access!",
    popularGames: ["Just Chatting", "Apex Legends", "Minecraft", "Fortnite"],
    images: [
      "https://images.openai.com/static-rsc-4/IAuXO54ItpIVuRQn9n95Ll_NEVsicF22YtnuTXwL6QwXCb82c6GDTIKl3Ko0F_SBNHz_8MUs8TUQ9KEREDHozGiKrdSV9UIF24m8B_sGj4b11zFyEwcB2Usjgt56C2WkP-ztVvg1-4RxgVR0WIp-sORKkKS8vkaW69ejvgvRFA3gdQNvPjJKI5lkbUb4g3lc?purpose=fullsize",
      "https://images.unsplash.com/photo-1616588589676-62b3bd4ff6d2?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1643981896859-6025fe9dd3bc?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fHN0cmVhbWluZyUyMGJvb3RoJTIwbmVvbnxlbnwwfHwwfHx8MA%3D%3D"
    ]
  },
  "esports-arena": {
    title: "Esports Arena",
    genre: "Competitive Gaming",
    description: "The absolute focal point of the lounge. Our tournament-ready setups are designed specifically for competitive multiplayer gaming, fully equipped to host local competitions, broadcast intense matches, and support team scrims.",
    cost: "₹1499 / Hour per team (5 PCs)",
    players: "5v5 Teams",
    howToPlay: "Teams coordinate with lounge staff to ensure perfect match setups. PCs are strictly pre-configured to adhere to tournament rulesets. You'll play on our elevated main stage, with live casting integration and massive audience screens displaying your POV.",
    features: [
      "Dynamic Stage Lighting & Team Color RGBs",
      "Aviation-grade Noise-cancelling Headsets",
      "Integrated Caster Desk & Broadcast feeds",
      "Dedicated Spectator Seating Area"
    ],
    proTip: "Communication is key. The headsets have sidetone enabled so you can hear yourself—don't shout, your team can hear you perfectly.",
    popularGames: ["Valorant", "Rocket League", "Dota 2", "Overwatch 2"],
    images: [
      "https://images.openai.com/static-rsc-4/2dhYKkNFujGPmP-UjWShOrmLR7OxGjmuJo2WIGVSccEA5b37T09TWFk3xCB-GRK64HeApDi3xsoBsYLG-zFCc3vQxzQayMI8JvQDPFHGF94n6MRYXRfhY2vNBaI5w05wr87sZUdwKbMdetr51fWUlUEQhw92vak6x6fFQb77drjZn0yYNimARVrVbZ_MWUVq?purpose=fullsize",
      "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1000&q=80"
    ]
  },
  "party-room": {
    title: "Party Gaming Room",
    genre: "Co-op & Party",
    description: "A private, group-friendly gaming paradise for friends, corporate events, and birthday celebrations. Enjoy our spacious, sound-isolated lounge equipped with huge screens and a massive digital library of co-op and party games.",
    cost: "₹999 / Hour (Whole Room)",
    players: "Up to 15 Guests",
    howToPlay: "Connect your smartphones instantly for Jackbox Party Packs, grab up to 8 Joy-Cons for an explosive Super Smash Bros tournament, or fire up an epic Mario Kart session. You have full control over the room's customizable lighting and private music playlist via a central iPad tablet.",
    features: [
      "Dual 85-inch 8K UHD Displays",
      "Nintendo Switch & Extensive Party Game Library",
      "Stocked Mini-fridge & Custom Catering Options",
      "Private Sound System & Customizable RGB"
    ],
    proTip: "Queue up the Jackbox games first! It's the best icebreaker because everyone can play using their own smartphone without learning complex controls.",
    popularGames: ["Mario Kart 8 Deluxe", "Super Smash Bros. Ultimate", "Jackbox Party Pack 9", "Overcooked! 2"],
    images: [
      "https://images.openai.com/static-rsc-4/E4ciUWbyhbCuZSL7q1-xrrQcyygvWBuzXsUXa_MfP75VKOtt1KrY3PUCYOVEcERa6vykvWp62EFTJGZ8PudLvKa9lAy4r-Q9kFfoNfwpoN7QG4DfRG_sU8JV2NQ7FaZ9Gd28fyzWlKkYrAEcYkU3ojJDhvxWSoT45EnC_B0HokL3satLXUU9VhWwwi7WVbHe?purpose=fullsize",
      "https://images.unsplash.com/photo-1560253023-3ec5d502959f?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?auto=format&fit=crop&w=1000&q=80"
    ]
  }
};

function GamePage() {
  const { gameId } = useParams();
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(() => {
    return localStorage.getItem("sidebarOpen") === "true";
  });
  const [gameDB, setGameDB] = useState(null);

  const toggleSidebar = () => {
    setIsSidebarOpen((prev) => {
      const newState = !prev;
      localStorage.setItem("sidebarOpen", String(newState));
      return newState;
    });
  };

  useEffect(() => {
    // Always load from the updated hardcoded DB
    setGameDB(DEFAULT_GAME_DB);
    localStorage.setItem("gameDB", JSON.stringify(DEFAULT_GAME_DB));
  }, [gameId]);

  if (!gameDB) return null; // Wait until loaded

  const game = gameDB[gameId];
  const user = JSON.parse(localStorage.getItem("user")) || {};
  const isAdmin = user.role === "admin";

  if (!game) {
    return (
      <div className="game-page-error">
        <h2>Game profile not found.</h2>
        <button onClick={() => navigate("/")}>Return to Home</button>
      </div>
    );
  }

  return (
    <>
      <Navbar toggleSidebar={toggleSidebar} />
      <div className="page-layout">
        <Sidebar isOpen={isSidebarOpen} />
        <main className="game-content-area">
          <div className="ambient-bg" aria-hidden="true">
            <div className="ambient-glow"></div>
            <div className="ambient-glow glow-2"></div>
          </div>
          <div className="game-content-container">
            <header className="game-header">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <span className="eyebrow">{game.genre}</span>
                  <h1 className="game-title">{game.title}</h1>
                </div>
                {isAdmin && (
                  <button className="book-zone-btn" style={{ padding: '10px 20px', fontSize: '0.9rem', marginTop: '10px' }} onClick={() => navigate('/admin/games')}>⚙️ Edit Game</button>
                )}
              </div>
              <p className="game-description">{game.description}</p>
            </header>

            <section className="game-details-grid">
              <div className="detail-card">
                <h3>Pricing & Cost</h3>
                <p className="highlight-text">{game.cost}</p>
              </div>
              <div className="detail-card">
                <h3>Player Capacity</h3>
                <p className="highlight-text">{game.players}</p>
              </div>
              <div className="detail-card feature-list-card">
                <h3>Zone Features</h3>
                <ul>
                  {game.features.map((feature, idx) => (
                    <li key={idx}>{feature}</li>
                  ))}
                </ul>
              </div>
              <div className="detail-card feature-list-card">
                <h3>Top Played Titles</h3>
                <ul>
                  {game.popularGames.map((title, idx) => (
                    <li key={idx}>{title}</li>
                  ))}
                </ul>
              </div>
              <div className="detail-card pro-tip-card">
                <h3>Pro Tip</h3>
                <p>{game.proTip}</p>
              </div>
            </section>

            <section className="game-how-to">
              <h2>How to Play & Setup</h2>
              <p>{game.howToPlay}</p>
            </section>
            
            <section className="game-gallery-section">
              <h2>Experience the Zone</h2>
              <div className="game-gallery">
                {game.images.map((src, idx) => (
                  <div className="image-wrapper" key={idx}>
                    <img src={src} alt={`${game.title} immersive setup ${idx + 1}`} />
                  </div>
                ))}
              </div>
            </section>

            <div className="book-zone-container">
              <button className="book-zone-btn" onClick={() => navigate("/book")}>
                Reserve {game.title}
              </button>
            </div>
          </div>
        </main>
      </div>
    </>
  );
}

export default GamePage;