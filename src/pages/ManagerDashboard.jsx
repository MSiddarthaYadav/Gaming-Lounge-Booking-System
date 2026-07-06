
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaCalendarAlt, FaClock } from "react-icons/fa";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { DEFAULT_GAME_ZONES, DEFAULT_TIME_SLOTS } from "../data/defaults";
import "./ManagerDashboard.css";
import Footer from "../components/Footer";
import axios from "axios";


function ManagerDashboard() {
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [adminTournaments, setAdminTournaments] = useState([]);
  const [zones, setZones] = useState([]);
  const [times, setTimes] = useState([]);
const [currentDateTime, setCurrentDateTime] = useState(new Date());
const [foodOrders, setFoodOrders] = useState([]);
const [filter, setFilter] = useState("today");

const [isFooterModalOpen, setIsFooterModalOpen] = useState(false);
  const [footerFormData, setFooterFormData] = useState({
    about: "Experience the ultimate gaming setup with premium consoles, VR, and PC arenas.",
    email: "support@gamesphere.com",
    phone: "+1 (555) 000-0000",
    copyright: "© 2026 GameSphere Gaming Lounge. All rights reserved."
  });
useEffect(() => {
  loadDashboardData();

  const interval = setInterval(() => {
    loadDashboardData();
  }, 10000);

  return () => clearInterval(interval);
}, []);
const loadDashboardData = async () => {
  try {
    const bookingResponse = await axios.get(
      "http://localhost:8080/bookings"
    );
console.log("BOOKINGS:", bookingResponse.data);
    setBookings(bookingResponse.data);
const foodResponse = await axios.get(
  "http://localhost:8080/food-orders"
);

setFoodOrders(foodResponse.data);
    const storedZones = JSON.parse(localStorage.getItem("gameZones"));
    setZones(
      Array.isArray(storedZones)
        ? storedZones
        : DEFAULT_GAME_ZONES
    );

    const storedTimes = JSON.parse(localStorage.getItem("timeSlots"));
    setTimes(
      Array.isArray(storedTimes)
        ? storedTimes
        : DEFAULT_TIME_SLOTS
    );

const tournamentResponse = await axios.get(
  "http://localhost:8080/tournaments"
);

console.log("TOURNAMENTS:", tournamentResponse.data);

setAdminTournaments(tournamentResponse.data);

    const storedFooter = JSON.parse(
      localStorage.getItem("site_footer")
    );

    if (storedFooter) {
      setFooterFormData(storedFooter);
    }

  } catch (error) {
    console.error("Dashboard load failed", error);
  }
};

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentDateTime(new Date());
    }, 1000);
    
    return () => clearInterval(timer);
  }, []);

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

  const handleFooterSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem("site_footer", JSON.stringify(footerFormData));
    window.dispatchEvent(new Event("footerUpdated"));
    setIsFooterModalOpen(false);
  };

const today = new Date();

const startDate = new Date();

switch (filter) {
  case "yesterday":
    startDate.setDate(today.getDate() - 1);
    break;

  case "week":
    startDate.setDate(today.getDate() - 6);
    break;

  case "month":
    startDate.setDate(1);
    break;

  default:
    break;
}

const isInRange = (date) => {
  if (!date) return false;

  const d = new Date(date);

  if (filter === "today") {
    return d.toDateString() === today.toDateString();
  }

  if (filter === "yesterday") {
    return d.toDateString() === startDate.toDateString();
  }

  return d >= startDate && d <= today;
};

const filteredBookings = Array.isArray(bookings)
  ? bookings.filter(b => isInRange(b.createdAt))
  : [];
const filteredFoodOrders = Array.isArray(foodOrders)
  ? foodOrders.filter((o) => isInRange(o.createdAt))
  : [];
 const filteredTournaments = Array.isArray(adminTournaments)
  ? adminTournaments.filter(t => isInRange(t.createdAt))
  : [];
  const activeSessions =
  filteredBookings.filter(
    b =>
      b?.status !== "Rejected" &&
      b?.status !== "Declined" &&
      !b?.status?.includes('Cancel') &&
      b?.gameName !== "Food Order Only"
  ).length +
  filteredTournaments.length;
  let revenue = 0;
  const gameCounts = {};
  let mostPlayedGame = "N/A";
  let maxGameCount = 0;

  // Booking revenue
  filteredBookings.forEach((b) => {
    if (b?.status !== "Rejected" && b?.status !== "Declined" && !b?.status?.includes('Cancel')) {
      if (b?.gameName && b.gameName !== "Food Order Only") {
        revenue += 299; // Base session price approximation
        gameCounts[b.gameName] = (gameCounts[b.gameName] || 0) + 1;
        if (gameCounts[b.gameName] > maxGameCount) {
          maxGameCount = gameCounts[b.gameName];
          mostPlayedGame = b.gameName;
        }
      }
      if (b?.food && Array.isArray(b.food)) {
        b.food.forEach((item) => {
          revenue += (item.price || 0) * (item.quantity || 1);
        });
      }
    }
  });

// Tournament revenue
revenue += filteredTournaments.length * 299;
filteredFoodOrders.forEach((order) => {
  revenue += (order.price || 0) * (order.quantity || 1);
});

  const maxCapacity = (Array.isArray(zones) && zones.length > 0 ? zones.length : 1) * (Array.isArray(times) && times.length > 0 ? times.length : 1);
 filteredTournaments.forEach((t) => {
  const name = t.tournamentName || "Tournament";

  gameCounts[name] = (gameCounts[name] || 0) + 1;

  if (gameCounts[name] > maxGameCount) {
    maxGameCount = gameCounts[name];
    mostPlayedGame = name;
  }
});const occupancyPercent =
  activeSessions > 0
    ? Math.min(100, Math.round((activeSessions / maxCapacity) * 100))
    : 0;
console.log("ADMIN TOURNAMENTS:", adminTournaments);
console.log("TOURNAMENT COUNT:", adminTournaments.length);
console.log("REVENUE:", revenue);
console.log("Today's Bookings:", filteredBookings.length);
console.log("Today's Food Orders:", filteredFoodOrders.length);
console.log("Today's Tournaments:", filteredTournaments.length);

console.log(
  "Food Revenue:",
  filteredFoodOrders.reduce(
    (sum, o) => sum + ((o.price || 0) * (o.quantity || 1)),
    0
  )
);
const periodLabel = {
  today: "Today's",
  yesterday: "Yesterday's",
  week: "Last 7 Days",
  month: "This Month"
}[filter];

const revenueLabel = {
  today: "Revenue Today",
  yesterday: "Revenue Yesterday",
  week: "Revenue (Last 7 Days)",
  month: "Revenue This Month"
}[filter];

const recentActivities = [
  ...filteredBookings.map((b) => ({
    time: b.createdAt,
    text: `${b.username} booked ${b.gameName}`
  })),

  ...filteredFoodOrders.map((f) => ({
  time: f.createdAt,
  text: `${f.username} ordered ${f.itemName}`
})),

  ...filteredTournaments.map((t) => ({
    time: t.createdAt,
    text: `${t.fullName} registered for ${t.tournamentName}`
  }))
]
.filter((a) => a.time)
.sort((a, b) => new Date(b.time) - new Date(a.time))
.slice(0, 5); // Show only the 5 most recent activities
console.log("Today's Bookings:", filteredBookings.length);
console.log("Today's Food Orders:", filteredFoodOrders.length);
console.log("Today's Tournaments:", filteredTournaments.length);

console.log(
  "Food Revenue:",
  filteredFoodOrders.reduce(
    (sum, o) => sum + ((o.price || 0) * (o.quantity || 1)),
    0
  )
);
    const dashboardStats = [
  {
   label: `${periodLabel} Bookings`,
    value:
      filteredBookings.length +
      filteredTournaments.length +
      filteredFoodOrders.length
  },
{ label: revenueLabel, value: `₹${revenue.toFixed(2)}` },
  { label: "Active Sessions", value: activeSessions },
 { label: `${periodLabel} Most Played`, value: mostPlayedGame },
  { label: "Occupancy %", value: `${occupancyPercent}%` },
];

  const chartLabels = ["10 AM", "12 PM", "2 PM", "4 PM", "6 PM", "8 PM", "10 PM"];
  const peakData = new Array(7).fill(0);
  const revData = new Array(7).fill(0);

  const getRevIndex = (createdAt) => {
    if (!createdAt) return 6;
    const date = new Date(createdAt);
    if (isNaN(date.getTime())) return 6;
    const hour = date.getHours();
    if (hour < 12) return 0;
    if (hour < 14) return 1;
    if (hour < 16) return 2;
    if (hour < 18) return 3;
    if (hour < 20) return 4;
    if (hour < 22) return 5;
    return 6;
  };

  const getPeakIndex = (timeStr, createdAt) => {
    if (!timeStr) {
      if (!createdAt) return 6;
      const date = new Date(createdAt);
      if (isNaN(date.getTime())) return 6;
      const hour = date.getHours();
      if (hour < 12) return 0;
      if (hour < 14) return 1;
      if (hour < 16) return 2;
      if (hour < 18) return 3;
      if (hour < 20) return 4;
      if (hour < 22) return 5;
      return 6;
    }
    const upperTimeStr = String(timeStr).toUpperCase();
    if (upperTimeStr.includes("10") && upperTimeStr.includes("AM")) return 0;
    if (upperTimeStr.includes("11") && upperTimeStr.includes("AM")) return 0;
    if (upperTimeStr.includes("12") && upperTimeStr.includes("PM")) return 1;
    if (upperTimeStr.includes("1") && upperTimeStr.includes("PM")) return 1;
    if (upperTimeStr.includes("2") && upperTimeStr.includes("PM")) return 2;
    if (upperTimeStr.includes("3") && upperTimeStr.includes("PM")) return 2;
    if (upperTimeStr.includes("4") && upperTimeStr.includes("PM")) return 3;
    if (upperTimeStr.includes("5") && upperTimeStr.includes("PM")) return 3;
    if (upperTimeStr.includes("6") && upperTimeStr.includes("PM")) return 4;
    if (upperTimeStr.includes("7") && upperTimeStr.includes("PM")) return 4;
    if (upperTimeStr.includes("8") && upperTimeStr.includes("PM")) return 5;
    if (upperTimeStr.includes("9") && upperTimeStr.includes("PM")) return 5;
    if (upperTimeStr.includes("10") && upperTimeStr.includes("PM")) return 6;
    if (upperTimeStr.includes("11") && upperTimeStr.includes("PM")) return 6;
    
    return 6;
  };

  filteredBookings.forEach(b => {
    if (b?.status !== "Rejected" && b?.status !== "Declined" && !b?.status?.includes('Cancel')) {
      const revIndex = getRevIndex(b.createdAt);
      if (b.gameName !== "Food Order Only") {
        const peakIndex = getPeakIndex(b.bookingTime, b.createdAt);
        peakData[peakIndex] += 1;
        revData[revIndex] += 299;
      }
      if (b?.food && Array.isArray(b.food)) {
        b.food.forEach(item => {
          revData[revIndex] += (item.price || 0) * (item.quantity || 1);
        });
      }
    }
  });

 filteredTournaments.forEach((t) => {
  const peakIndex = getPeakIndex(t.time, t.createdAt);
  peakData[peakIndex] += 1;

  const revIndex = getRevIndex(t.createdAt);
  revData[revIndex] += 299;
});

filteredFoodOrders.forEach((order) => {
  const revIndex = getRevIndex(order.createdAt);
  revData[revIndex] += (order.price || 0) * (order.quantity || 1);
});

console.log("REV DATA:", revData);
console.log("PEAK DATA:", peakData); 
  const maxPeak = Math.max(...peakData, 5); // Fallback scale 
  const maxRev = Math.max(...revData, 50); // Fallback scale

  const formattedDate = currentDateTime.toLocaleDateString("en-US", {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  const formattedTime = currentDateTime.toLocaleTimeString("en-US", {
    hour: '2-digit',
    minute: '2-digit'
  });

  return (
    <>
      <Navbar toggleSidebar={toggleSidebar} />
      <div className="page-layout">
        <Sidebar isOpen={isSidebarOpen} />
        <main className="manager-dashboard-page container main-content">
        <section className="summary-panel">
          <div className="summary-header" style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <span className="eyebrow">Manager Dashboard</span>
              <h2>Operations overview</h2>
              <p>Monitor bookings, manage schedule, and keep the lounge running smoothly.</p>
           <div
  style={{
    display: "flex",
    gap: "12px",
    marginTop: "20px",
    flexWrap: "wrap"
  }}
>
  {[
    { key: "today", label: "Today" },
    { key: "yesterday", label: "Yesterday" },
    { key: "week", label: "Last 7 Days" },
    { key: "month", label: "This Month" }
  ].map((item) => (
    <button
      key={item.key}
      onClick={() => setFilter(item.key)}
      style={{
        padding: "10px 18px",
        borderRadius: "25px",
        border: "none",
        cursor: "pointer",
        fontWeight: "600",
        transition: ".3s",
        background:
          filter === item.key
            ? "#38bdf8"
            : "rgba(255,255,255,.08)",
        color:
          filter === item.key
            ? "#06131d"
            : "#fff"
      }}
    >
      {item.label}
    </button>
  ))}
</div>
 </div>
            <div className="realtime-clock" style={{ display: 'flex', gap: '20px', background: 'rgba(15, 23, 42, 0.6)', padding: '16px 24px', borderRadius: '12px', border: '1px solid rgba(56, 189, 248, 0.2)', backdropFilter: 'blur(8px)', boxShadow: '0 4px 20px rgba(0,0,0,0.2)' }}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', paddingRight: '20px', borderRight: '1px solid rgba(255, 255, 255, 0.1)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#94a3b8', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '6px', fontWeight: '600' }}>
                  <FaCalendarAlt /> Date
                </div>
                <div style={{ color: '#f8fafc', fontSize: '1.05rem', fontWeight: '500', letterSpacing: '0.5px' }}>
                  {formattedDate}
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#38bdf8', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '6px', fontWeight: '600' }}>
                  <FaClock /> Time
                </div>
                <div style={{ color: '#e0f2fe', fontSize: '1.05rem', fontWeight: '600', letterSpacing: '1px' }}>
                  {formattedTime}
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="summary-cards" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '24px', marginBottom: '40px' }}>
          {dashboardStats.map((stat, index) => (
            <div className="stat-box" key={index}>
              <div className="stat-number">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="charts-grid">
          <div className="chart-card">
          <h3>{revenueLabel}</h3>
            <div style={{ display: 'flex', alignItems: 'flex-end', height: '220px', gap: '12px', paddingBottom: '10px' }}>
              {revData.map((val, i) => (
                <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%', justifyContent: 'flex-end' }}>
                  <div style={{ fontSize: '0.75rem', color: '#f8fafc', marginBottom: '6px' }}>
                    {val > 0 ? `₹${val.toFixed(0)}` : ''}
                  </div>
                  <div style={{ width: '100%', background: 'linear-gradient(to top, rgba(56, 189, 248, 0.2), #38bdf8)', height: `${(val / maxRev) * 100}%`, minHeight: '4px', borderRadius: '6px 6px 0 0', transition: 'height 0.5s ease' }}></div>
                  <span style={{ fontSize: '0.75rem', color: '#94a3b8', marginTop: '10px', whiteSpace: 'nowrap' }}>{chartLabels[i]}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="chart-card">
          <h3>{periodLabel} Peak Booking Hours</h3>
            <div style={{ display: 'flex', alignItems: 'flex-end', height: '220px', gap: '12px', paddingBottom: '10px' }}>
              {peakData.map((val, i) => (
                <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%', justifyContent: 'flex-end' }}>
                  <div style={{ fontSize: '0.75rem', color: '#f8fafc', marginBottom: '6px' }}>
                    {val > 0 ? val : ''}
                  </div>
                  <div style={{ width: '100%', background: 'linear-gradient(to top, rgba(168, 85, 247, 0.2), #a855f7)', height: `${(val / maxPeak) * 100}%`, minHeight: '4px', borderRadius: '6px 6px 0 0', transition: 'height 0.5s ease' }}></div>
                  <span style={{ fontSize: '0.75rem', color: '#94a3b8', marginTop: '10px', whiteSpace: 'nowrap' }}>{chartLabels[i]}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <section className="admin-actions">
          <button onClick={() => navigate('/admin/add')} className="secondary">Edit Zones & Times</button>
          <button onClick={() => navigate('/admin/games')} className="secondary">Manage Games</button>
          <button onClick={() => navigate('/admin/manage')}>Review Bookings</button>
          <button onClick={() => navigate('/tournaments')} className="secondary">View Tournaments</button>
          <button onClick={() => navigate('/admin/food')} className="secondary">Manage Food Menu</button>
          <button onClick={() => setIsFooterModalOpen(true)} className="secondary">Edit Footer</button>
        </section>

        <section className="table-panel">
          <h3>Live lounge schedule</h3>
          <div className="schedule-grid">
            <div className="schedule-card">
              <h4>Available Zones</h4>
              <ul>
              {Array.isArray(zones) && zones.map((zone) => (
                  <li key={zone}>{zone}</li>
                ))}
              </ul>
            </div>
            <div className="schedule-card">
              <h4>Time slots</h4>
              <ul>
              {Array.isArray(times) && times.map((slot) => (
                  <li key={slot}>{slot}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="table-panel">
          <h3>{periodLabel} Bookings</h3>
          {filteredBookings.length === 0 ? (
            <p className="status-card">No bookings for today.</p>
          ) : (
            <div className="booking-table">
              {filteredBookings.map((booking, idx) => (
                <div key={booking?.id || idx} className="table-row">
                  <span>{booking?.username || "Unknown Player"}</span>
                  <span>{booking?.gameName || "Unknown Zone"}</span>
                  <span>{booking?.bookingTime || "Unknown Time"}</span>
                  <span style={{ color: '#34d399', fontWeight: 'bold' }}>✓ Confirmed</span>
                </div>
              ))}
            </div>
          )}
        </section>
        <section className="table-panel" style={{ marginTop: '30px' }}>
 <h3>{periodLabel} Food Orders</h3>

  {filteredFoodOrders.length === 0 ? (
    <p className="status-card">No food orders today.</p>
  ) : (
    <div className="booking-table">
      {filteredFoodOrders
        .slice()
        .reverse()
        .slice(0, 5)
        .map((order, idx) => (
          <div key={order.id || idx} className="table-row">
            <span>{order.username}</span>
            <span>{order.itemName}</span>
            <span>Qty: {order.quantity}</span>
            <span style={{ color: "#34d399", fontWeight: "bold" }}>
              ✓ {order.status}
            </span>
          </div>
        ))}
    </div>
  )}
</section>
<section className="table-panel" style={{ marginTop: '30px' }}>
  <h3>Recent Activity Feed</h3>

  {recentActivities.length === 0 ? (
    <p className="status-card">No recent activity.</p>
  ) : (
    <div className="booking-table">
  {recentActivities.map((activity, idx) => (
 <div
  key={idx}
  className="table-row"
  style={{
    display: "flex",
    alignItems: "center"
  }}
>
  <span style={{ width: "300px" }}>
    {new Date(activity.time).toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true
    })}
  </span>

  <span style={{ flex: 1 }}>
    {activity.text}
  </span>
</div>
  ))}
</div>
  )}
</section>
        <section className="table-panel" style={{ marginTop: '30px' }}>
       <h3>{periodLabel} Tournament Registrations</h3>
          {!Array.isArray(filteredTournaments) || filteredTournaments.length === 0 ? (
            <p className="status-card">No tournament registrations yet.</p>
          ) : (
            <div className="booking-table">
              {[...filteredTournaments].reverse().slice(0, 5).map((reg, idx) => (
                <div key={reg?.id || idx} className="table-row">
                  <span>
  {reg?.fullName} ({reg?.gamerTag})
</span>

<span>
  {reg?.tournamentName}
</span>

<span>
  {reg?.phone}
</span>
                  <span style={{ color: '#34d399', fontWeight: 'bold' }}>✓ Registered</span>
                </div>
              ))}
            </div>
          )}
        </section>

        <Footer />
      </main>
      </div>

      {isFooterModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>Edit Footer Content</h2>
            <form onSubmit={handleFooterSubmit}>
              <div className="form-group">
                <label>About / Description</label>
                <textarea 
                  rows="3" 
                  value={footerFormData.about} 
                  onChange={(e) => setFooterFormData({...footerFormData, about: e.target.value})} 
                  required 
                />
              </div>
              <div className="form-group">
                <label>Support Email</label>
                <input 
                  type="email" 
                  value={footerFormData.email} 
                  onChange={(e) => setFooterFormData({...footerFormData, email: e.target.value})} 
                  required 
                />
              </div>
              <div className="form-group">
                <label>Support Phone</label>
                <input 
                  type="text" 
                  value={footerFormData.phone} 
                  onChange={(e) => setFooterFormData({...footerFormData, phone: e.target.value})} 
                  required 
                />
              </div>
              <div className="form-group">
                <label>Copyright Text</label>
                <input 
                  type="text" 
                  value={footerFormData.copyright} 
                  onChange={(e) => setFooterFormData({...footerFormData, copyright: e.target.value})} 
                  required 
                />
              </div>
              <div className="modal-actions">
                <button type="button" className="cancel-btn" onClick={() => setIsFooterModalOpen(false)}>Cancel</button>
                <button type="submit" className="save-btn">Save Changes</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

export default ManagerDashboard;
