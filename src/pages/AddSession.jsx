import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { DEFAULT_GAME_ZONES, DEFAULT_TIME_SLOTS, DEFAULTS_VERSION } from "../data/defaults";
import "./AddSession.css";
import bg1 from "../assets/login-slides/gaming-pc-lounge.png";
import bg2 from "../assets/login-slides/console-lounge.png";
import bg3 from "../assets/login-slides/vr-racing-lounge.png";

const BACKGROUNDS = [bg1, bg2, bg3];

function AddSession() {
  const [zoneName, setZoneName] = useState("");
  const [slotTime, setSlotTime] = useState("");
  const [zones, setZones] = useState([]);
  const [times, setTimes] = useState([]);
  const [zoneToDelete, setZoneToDelete] = useState(null);
  const [timeToDelete, setTimeToDelete] = useState(null);
  const [bgIndex, setBgIndex] = useState(0);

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
    const storedZones = JSON.parse(localStorage.getItem("gameZones"));
    const storedTimes = JSON.parse(localStorage.getItem("timeSlots"));
    const storedVersion = Number(localStorage.getItem("defaultsVersion"));
    const shouldResetDefaults = storedVersion !== DEFAULTS_VERSION;

    const zonesToSet = shouldResetDefaults || !Array.isArray(storedZones)
      ? [...DEFAULT_GAME_ZONES]
      : [...new Set(storedZones)];
    localStorage.setItem("gameZones", JSON.stringify(zonesToSet));
    setZones(zonesToSet);

    const timesToSet = shouldResetDefaults || !Array.isArray(storedTimes)
      ? [...DEFAULT_TIME_SLOTS]
      : [...new Set(storedTimes)];
    timesToSet.sort((a, b) => {
      const parseTime = (timeStr) => {
        const [time, period] = timeStr.split(' ');
        let [hours, mins] = time.split(':').map(Number);
        if (period === 'PM' && hours !== 12) hours += 12;
        if (period === 'AM' && hours === 12) hours = 0;
        return hours * 60 + mins;
      };
      return parseTime(a) - parseTime(b);
    });
    localStorage.setItem("timeSlots", JSON.stringify(timesToSet));
    localStorage.setItem("defaultsVersion", DEFAULTS_VERSION);
    setTimes(timesToSet);
  }, []);

  // Handle the background slideshow interval
  useEffect(() => {
    const interval = setInterval(() => {
      setBgIndex((prev) => (prev + 1) % BACKGROUNDS.length);
    }, 4500); // Shift every 4.5 seconds
    return () => clearInterval(interval);
  }, []);

  const saveZones = (nextZones) => {
    setZones(nextZones);
    localStorage.setItem("gameZones", JSON.stringify(nextZones));
  };

  const saveTimes = (nextTimes) => {
    setTimes(nextTimes);
    localStorage.setItem("timeSlots", JSON.stringify(nextTimes));
  };

const addZone = () => {
  const name = zoneName.trim();
  if (!name || zones.includes(name)) return;
  const next = [...zones, name];
  saveZones(next);
  setZoneName("");
};

const addTime = () => {
  const trimmedTime = slotTime.trim();
  if (!trimmedTime || times.includes(trimmedTime)) return;
  const next = [...times, trimmedTime];
  saveTimes(next);
  setSlotTime("");
};

  const confirmDeleteZone = () => {
    if (zoneToDelete) {
      saveZones(zones.filter((zone) => zone !== zoneToDelete));
      setZoneToDelete(null);
    }
  };

  const confirmDeleteTime = () => {
    if (timeToDelete) {
      saveTimes(times.filter((time) => time !== timeToDelete));
      setTimeToDelete(null);
    }
  };

  return (
    <>
      <Navbar toggleSidebar={toggleSidebar} />
      <div className="page-layout">
        <Sidebar isOpen={isSidebarOpen} />
        <main className="add-session-page container admin-panel main-content">
        <style>{`
            .add-session-page.main-content {
              position: relative;
              overflow: hidden;
              padding-top: 40px;
              padding-bottom: 40px;
              display: flex;
              justify-content: center;
              align-items: center;
              min-height: calc(100vh - 100px);
            }
            .book-session-bg-wrapper {
              position: absolute;
              z-index: 0;
              top: -20px; left: -20px; right: -20px; bottom: -20px;
              overflow: hidden;
              filter: blur(4px) brightness(0.5);
            }
            .book-session-bg-slide {
              position: absolute;
              top: 0; left: 0; right: 0; bottom: 0;
              background-size: cover;
              background-position: center;
              opacity: 0;
              transition: opacity 1.2s ease-in-out, transform 5.5s linear;
              transform: scale(1);
            }
            .book-session-bg-slide.active {
              opacity: 1;
              transform: scale(1.05);
            }
            .add-session-page .admin-card {
              position: relative;
              z-index: 1;
              background: rgba(15, 23, 42, 0.75);
              backdrop-filter: blur(24px);
              border: 1px solid rgba(56, 189, 248, 0.4);
              box-shadow: 0 0 40px rgba(0, 0, 0, 0.8), 0 0 15px rgba(56, 189, 248, 0.2);
              width: 100%;
            }
            .add-session-page .input-group {
              flex-wrap: nowrap !important;
            }
          `}</style>
          <div className="book-session-bg-wrapper">
            {BACKGROUNDS.map((bg, idx) => (
              <div key={idx} className={`book-session-bg-slide ${idx === bgIndex ? 'active' : ''}`} style={{ backgroundImage: `url(${bg})` }} />
            ))}
          </div>
        <section className="admin-card">
          <span className="eyebrow">Schedule Editor</span>
          <h2>Edit game zones and session times</h2>
          <p>Customize the lounge options so customer bookings feel realistic and up to date.</p>

          <div className="control-grid">
            <div>
              <h3>Game zones</h3>
              <div className="tag-list">
                {zones.map((zone) => (
                  <button key={zone} className="tag-pill" onClick={() => setZoneToDelete(zone)}>
                    {zone} <span>×</span>
                  </button>
                ))}
              </div>
              <div className="input-group">
                <input
                  placeholder="Add new game zone"
                  value={zoneName}
                  onChange={(e) => setZoneName(e.target.value)}
                />
                <button className="secondary" onClick={addZone}>Add zone</button>
              </div>
            </div>

            <div>
              <h3>Time slots</h3>
              <div className="tag-list">
                {times.map((entry) => (
                  <button key={entry} className="tag-pill" onClick={() => setTimeToDelete(entry)}>
                    {entry} <span>×</span>
                  </button>
                ))}
              </div>
              <div className="input-group">
                <input
                  placeholder="Add new time slot"
                  value={slotTime}
                  onChange={(e) => setSlotTime(e.target.value)}
                />
                <button className="secondary" onClick={addTime}>Add time</button>
              </div>
            </div>
          </div>

          <p className="note-text">Tap a tag to remove it. Changes save instantly and update the booking options for customers.</p>
        </section>
      </main>
      </div>

      {zoneToDelete && (
        <div className="modal-overlay">
          <div className="confirm-dialog">
            <h3>Confirm Deletion</h3>
            <p>Are you sure you want to remove the "{zoneToDelete}" game zone?</p>
            <div className="modal-actions">
              <button className="cancel-btn" onClick={() => setZoneToDelete(null)}>Cancel</button>
              <button className="delete-btn" onClick={confirmDeleteZone}>Delete</button>
            </div>
          </div>
        </div>
      )}

      {timeToDelete && (
        <div className="modal-overlay">
          <div className="confirm-dialog">
            <h3>Confirm Deletion</h3>
            <p>Are you sure you want to remove the "{timeToDelete}" time slot?</p>
            <div className="modal-actions">
              <button className="cancel-btn" onClick={() => setTimeToDelete(null)}>Cancel</button>
              <button className="delete-btn" onClick={confirmDeleteTime}>Delete</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default AddSession;
