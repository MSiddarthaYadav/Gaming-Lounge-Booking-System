import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { FaGamepad, FaLock, FaShieldAlt } from "react-icons/fa";
import gamingPcLounge from "../assets/login-slides/gaming-pc-lounge.png";
import consoleLounge from "../assets/login-slides/console-lounge.png";
import vrRacingLounge from "../assets/login-slides/vr-racing-lounge.png";
import "./AdminLogin.css";
import axios from "axios";

function AdminLogin() {
  const navigate = useNavigate();
  const location = useLocation();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [isAnimating, setIsAnimating] = useState(false);
  const [isEntering, setIsEntering] = useState(location.state?.isEntering || false);

  useEffect(() => {
    if (isEntering) {
      const timer = setTimeout(() => setIsEntering(false), 250);
      return () => clearTimeout(timer);
    }
  }, [isEntering]);

const handleLogin = async () => {

  try {

    const response = await axios.post(
      "http://localhost:8080/users/login",
      {
        username,
        password
      }
    );

    const user = response.data;

if (!user || user.role.toLowerCase() !== "admin") {
      setMessage("Invalid admin credentials");
      setMessageType("error");
      return;
    }

    localStorage.setItem("user", JSON.stringify(user));

    window.gamesphereAllowStoredUser = true;
    window.dispatchEvent(new Event("userChange"));

    navigate("/admin");

  } catch (error) {
    setMessage("Invalid admin credentials");
    setMessageType("error");
  }
};

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && e.target.tagName === "INPUT") {
      handleLogin();
    }
  };

  const handlePlayerLoginNavigate = () => {
    if (isAnimating || isEntering) return;
    setIsAnimating(true);
    setTimeout(() => {
      navigate('/login', { state: { isEntering: true } });
    }, 250);
  };

  return (
    <div className="admin-auth-page">
      <style>{`
        .unique-card-transition {
          animation: unique-swap 0.5s cubic-bezier(0.4, 0, 0.2, 1) forwards;
        }
        
        @keyframes unique-swap {
          0% { transform: perspective(1000px) translateZ(0px) rotateY(0deg) scale(1); opacity: 1; }
          40% { transform: perspective(1000px) translateZ(-150px) rotateY(-5deg) scale(0.95); opacity: 0; filter: blur(3px); }
          60% { transform: perspective(1000px) translateZ(-150px) rotateY(5deg) scale(0.95); opacity: 0; filter: blur(3px); }
          100% { transform: perspective(1000px) translateZ(0px) rotateY(0deg) scale(1); opacity: 1; filter: blur(0px); }
        }

        .unique-card-enter {
          animation: unique-enter 0.25s cubic-bezier(0.4, 0, 0.2, 1) forwards;
        }
        @keyframes unique-enter {
          0% { transform: perspective(1000px) translateZ(-150px) rotateY(5deg) scale(0.95); opacity: 0; filter: blur(3px); }
          100% { transform: perspective(1000px) translateZ(0px) rotateY(0deg) scale(1); opacity: 1; filter: blur(0px); }
        }
      `}</style>
      <div className="admin-auth-shell">
        <header className="admin-auth-brand-header">
          <div className="admin-auth-brand">
            <FaGamepad />
            <span>GameSphere</span>
          </div>
        </header>

        <main className="admin-auth-stage">
          <section className="admin-auth-copy">
            <div className="admin-auth-slider" aria-hidden="true">
              <img src={gamingPcLounge} alt="" />
              <img src={consoleLounge} alt="" />
              <img src={vrRacingLounge} alt="" />
            </div>
            <div className="admin-auth-copy-inner admin-auth-copy-one">
              <span>PC Control</span>
              <h1>Track every active station.</h1>
              <p>Monitor PC lounge bookings and keep premium rigs ready.</p>
            </div>
            <div className="admin-auth-copy-inner admin-auth-copy-two">
              <span>Console Rooms</span>
              <h1>Coordinate group sessions.</h1>
              <p>Review room reservations and keep each setup guest-ready.</p>
            </div>
            <div className="admin-auth-copy-inner admin-auth-copy-three">
              <span>VR Racing</span>
              <h1>Keep the queue moving.</h1>
              <p>Manage immersive zones with a clear admin view.</p>
            </div>
          </section>

          <section className={`admin-auth-card ${isAnimating ? "unique-card-transition" : ""} ${isEntering ? "unique-card-enter" : ""}`} onKeyDown={handleKeyDown}>
            <div className="admin-auth-card-title">
              <div>
                <span className="eyebrow">Admin Access</span>
                <h2>Manager sign in</h2>
              </div>
              <div className="admin-auth-icon">
                <FaShieldAlt />
              </div>
            </div>

            <label>
              Admin username
              <input
                placeholder="admin"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </label>

            <label>
              Password
              <input
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </label>

            <button className="admin-auth-submit" onClick={handleLogin}>
              <FaLock />
              Login
            </button>

            <button className="admin-auth-secondary" type="button" onClick={handlePlayerLoginNavigate}>
              Player login
            </button>

            {message && (
              <div className={`admin-auth-message ${messageType}`}>
                {message}
              </div>
            )}
          </section>
        </main>
      </div>
    </div>
  );
}

export default AdminLogin;
