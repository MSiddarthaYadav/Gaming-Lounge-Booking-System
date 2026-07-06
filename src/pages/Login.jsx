import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { FaEye, FaEyeSlash, FaGamepad } from "react-icons/fa";
import gamingPcLounge from "../assets/login-slides/gaming-pc-lounge.png";
import consoleLounge from "../assets/login-slides/console-lounge.png";
import vrRacingLounge from "../assets/login-slides/vr-racing-lounge.png";
import "./Login.css";
import axios from "axios";


const defaultUsers = [
  { username: "user", password: "123", role: "user" },
  { username: "admin", password: "123", role: "admin" },
];

const getInitialUsers = () => {
  const storedUsers = JSON.parse(localStorage.getItem("users"));
  if (storedUsers) {
    return storedUsers;
  }

  localStorage.setItem("users", JSON.stringify(defaultUsers));
  return defaultUsers;
};

function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isSignup, setIsSignup] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isEntering, setIsEntering] = useState(location.state?.isEntering || false);
  const [showPassword, setShowPassword] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
 const [email, setEmail] = useState("");
  const [users, setUsers] = useState(getInitialUsers);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [dob, setDob] = useState("");

  useEffect(() => {
    if (isEntering) {
      const timer = setTimeout(() => setIsEntering(false), 250);
      return () => clearTimeout(timer);
    }
  }, [isEntering]);

  const toggleMode = (mode) => {
    if (mode === isSignup || isAnimating || isEntering) return;
    setMessage("");
    setMessageType("");
    setIsAnimating(true);
    setTimeout(() => setIsSignup(mode), 250); // Swap content at midpoint
    setTimeout(() => setIsAnimating(false), 500); // End animation
  };

  const handleAdminNavigate = () => {
    if (isAnimating || isEntering) return;
    setIsAnimating(true);
    setTimeout(() => {
      navigate('/admin-login', { state: { isEntering: true } });
    }, 250);
  };

  const handleAuth = async () => {
    setMessage("");
    setMessageType("");

    if (isSignup) {
        if (!username || !email || !password || !confirmPassword || !dob) {
        setMessage("Please fill all fields, including Date of Birth.");
        setMessageType("error");
        return;
      }
      if (password !== confirmPassword) {
        setMessage("Passwords do not match.");
        setMessageType("error");
        return;
      }

      const exists = users.some((user) => user.username.toLowerCase() === username.trim().toLowerCase());
      if (exists) {
        setMessage("This username is already taken.");
        setMessageType("error");
        return;
      }

  try {
 await axios.post("http://localhost:8080/users", {
  username: username.trim(),
  email: email.trim(),
  password: password,
  role: "user",
  dob: dob
});

  setMessage("Account created successfully.");
  setMessageType("success");

} catch (error) {
  setMessage("Registration failed.");
  setMessageType("error");
}
      setMessageType("success");
      setIsSignup(false);
      setUsername("");
      setPassword("");
      setConfirmPassword("");
      setDob("");
      setEmail("");
      return;
    }

    try {
  const response = await axios.post(
  "http://localhost:8080/users/login",
  {
    username: username.trim(),
    password: password
  }
);

const user = response.data;

  if (!user) {
    setMessage("Invalid credentials");
    setMessageType("error");
    return;
  }

 localStorage.setItem("user", JSON.stringify(user));

window.gamesphereAllowStoredUser = true;
window.dispatchEvent(new Event("userChange"));

navigate("/");
} catch (error) {
  setMessage("Server error");
  setMessageType("error");
}

  };

  const handleForgot = () => {
    setMessage("Forgot password? Contact lounge support to recover your access.");
    setMessageType("info");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && e.target.tagName === "INPUT") {
      handleAuth();
    }
  };

  return (
    <div className="auth-page">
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
      <div className="auth-sky" />
      <div className="auth-shell">
        <header className="auth-brand-header">
          <div className="auth-brand">
            <FaGamepad />
            <span>GameSphere</span>
          </div>
        </header>

        <main className="auth-stage">
          <section className="auth-hero">
            <div className="auth-slider" aria-hidden="true">
              <img src={gamingPcLounge} alt="" />
              <img src={consoleLounge} alt="" />
              <img src={vrRacingLounge} alt="" />
            </div>
            <div className="auth-slide-copy auth-slide-copy-one">
              <span>PC Arena</span>
              <h1>Power up your next session.</h1>
              <p>Book high-refresh rigs built for focused competitive play.</p>
            </div>
            <div className="auth-slide-copy auth-slide-copy-two">
              <span>Console Lounge</span>
              <h1>Bring the squad together.</h1>
              <p>Reserve private console rooms for co-op, sports, and party games.</p>
            </div>
            <div className="auth-slide-copy auth-slide-copy-three">
              <span>VR Racing</span>
              <h1>Step into the track.</h1>
              <p>Lock in immersive VR and racing setups before you arrive.</p>
            </div>
          </section>

          <section className={`auth-panel ${isAnimating ? "unique-card-transition" : ""} ${isEntering ? "unique-card-enter" : ""}`} onKeyDown={handleKeyDown}>
            <div className={`switch-line ${isSignup ? "show-register" : "show-signin"}`}>
              <button className={`tab-button ${!isSignup ? "active" : ""}`} onClick={() => toggleMode(false)}>
                Sign in
              </button>
              <button className={`tab-button ${isSignup ? "active" : ""}`} onClick={() => toggleMode(true)}>
                Register
              </button>
            </div>

            <div className="panel-title-row">
              <div>
                <p className="eyebrow">{isSignup ? "New Player Access" : "Welcome Back"}</p>
                <h2>{isSignup ? "Create player account" : "Sign in to GameSphere"}</h2>
              </div>
              <div className="panel-logo">
                <FaGamepad />
              </div>
            </div>

            {message && <div className={`auth-message ${messageType}`}>{message}</div>}

            <div className="auth-field">
              <label>Username</label>
              <input
                placeholder="player_one"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>

            <div className="auth-field password-field">
              <label>Password</label>
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button className="eye-icon" type="button" onClick={() => setShowPassword(!showPassword)} aria-label="Toggle password visibility">
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>

            {isSignup && (
              <div className="auth-field password-field">
                <label>Confirm password</label>
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Repeat your password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
              </div>
            )}
            {isSignup && (
  <div className="auth-field">
    <label>Email</label>
    <input
      type="email"
      value={email}
      onChange={(e) => setEmail(e.target.value)}
      placeholder="Enter email"
      required
    />
  </div>
)}
          {isSignup && (
  <div className="auth-field">
    <label>Date of Birth</label>
    <input
      type="date"
      value={dob}
      onChange={(e) => setDob(e.target.value)}
      required
    />
  </div>
)}

            <div className="auth-meta-row">
              {!isSignup && (
                <button type="button" className="link-button" onClick={handleForgot}>
                  Forgot password?
                </button>
              )}
            </div>

            <button className="primary-button" onClick={handleAuth}>
              {isSignup ? "Create lounge account" : "Sign in and reserve"}
            </button>

            {!isSignup && (
              <button className="secondary-button" type="button" onClick={handleAdminNavigate}>
                Admin login
              </button>
            )}

            <p className="toggle-text">
              {isSignup ? "Already registered?" : "New to GameSphere?"}
              <button type="button" onClick={() => toggleMode(!isSignup)}>
                {isSignup ? "Sign in" : "Register now"}
              </button>
            </p>
          </section>
        </main>
      </div>
    </div>
  );
}

export default Login;
