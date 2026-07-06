import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { FaEdit, FaTrophy, FaGamepad, FaMoon, FaCar, FaHamburger, FaStar, FaHistory, FaGift, FaHeart, FaCogs, FaCamera } from "react-icons/fa";
import "./UserProfile.css";
import axios from "axios";

const DUMMY_ACHIEVEMENTS = [
  { id: 1, icon: <FaTrophy />, title: "Tournament Winner", desc: "Won 1st place in Summer Cup" },
  { id: 2, icon: <FaGamepad />, title: "Pro Gamer", desc: "Played over 40 hours" },
  { id: 3, icon: <FaMoon />, title: "Night Gamer", desc: "Booked 5 night sessions" },
  { id: 4, icon: <FaCar />, title: "Racing King", desc: "Top 10 in Racing Leaderboard" },
  { id: 5, icon: <FaHamburger />, title: "Food Lover", desc: "Ordered food 20+ times" },
  { id: 6, icon: <FaStar />, title: "Top Scorer", desc: "Reached 10,000 XP" },
];

const DUMMY_FAV_ZONES = [
  { id: "ps5", name: "PS5 Arena", img: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=300&q=80" },
  { id: "vr", name: "VR Zone", img: "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?auto=format&fit=crop&w=300&q=80" },
  { id: "racing", name: "Racing Sims", img: "https://images.unsplash.com/photo-1614200187524-dc4b892acf16?auto=format&fit=crop&w=300&q=80" },
];

const DUMMY_REWARDS = [
  { id: 1, title: "10% OFF Gaming", code: "GAME10", type: "Discount" },
  { id: 2, title: "Birthday Free Drink", code: "BDAYDRINK", type: "Birthday" },
];

function UserProfile() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(() => localStorage.getItem("sidebarOpen") === "true");
  const toggleSidebar = () => setIsSidebarOpen(p => { localStorage.setItem("sidebarOpen", String(!p)); return !p; });

  const user = JSON.parse(localStorage.getItem("user")) || {};
const [profile, setProfile] = useState({
  username: user.username || "Guest",
  email: user.email || `${user.username || "guest"}@gamesphere.com`,
  avatar: user.avatar || "",
  memberSince: user.memberSince || "Jan 2026",
  level: "Gold Tier",
  xp: 8500,
  nextLevelXp: 10000,
  dob: user.dob || ""
});

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editForm, setEditForm] = useState(profile);
  const [history, setHistory] = useState([]);
  const [stats, setStats] = useState({
  totalBookings: 0,
  totalOrders: 0,
  tournaments: 0,
  hoursPlayed: 0,
  favoriteZone: "N/A",
  loyaltyPoints: 0
});
useEffect(() => {
  loadUserData();

  const interval = setInterval(() => {
    loadUserData();
  }, 10000);

  return () => clearInterval(interval);
}, [profile.username]);

const loadUserData = async () => {
  try {
    const bookingsRes =
      await axios.get("http://localhost:8080/bookings");

    const foodRes =
      await axios.get("http://localhost:8080/food-orders");

    const tournamentsRes =
      await axios.get("http://localhost:8080/tournaments");

    const userBookings =
      bookingsRes.data.filter(
        b => b.username === profile.username
      );

    const userFoodOrders =
      foodRes.data.filter(
        f => f.username === profile.username
      );

    const userTournaments =
      tournamentsRes.data.filter(
        t => t.username === profile.username ||
             t.fullName === profile.username
      );

    const gameCount = {};

    userBookings.forEach(b => {
      gameCount[b.gameName] =
        (gameCount[b.gameName] || 0) + 1;
    });

    let favoriteZone = "N/A";
    let max = 0;

    Object.entries(gameCount).forEach(([game, count]) => {
      if (count > max) {
        max = count;
        favoriteZone = game;
      }
    });

    setStats({
      totalBookings: userBookings.length,
      totalOrders: userFoodOrders.length,
      tournaments: userTournaments.length,
      hoursPlayed: userBookings.length,
      favoriteZone,
      loyaltyPoints:
        (userBookings.length * 100) +
        (userFoodOrders.length * 25)
    });

    setHistory(
      [...userBookings]
        .reverse()
        .slice(0, 5)
    );

  } catch (err) {
    console.error(err);
  }
};

const handleImageUpload = (e) => {
  const file = e.target.files[0];

  if (!file) return;

  const reader = new FileReader();

  reader.onloadend = () => {
    setEditForm({
      ...editForm,
      avatar: reader.result
    });
  };

  reader.readAsDataURL(file);
};

const handleEditSubmit = async (e) => {
  e.preventDefault();

  try {

    const response = await axios.put(
      `http://localhost:8080/users/${user.id}`,
      {
  username: editForm.username,
  email: editForm.email,
  dob: editForm.dob,
    avatar: editForm.avatar
}
    );

    const updatedUser = response.data;

    localStorage.setItem(
      "user",
      JSON.stringify(updatedUser)
    );

    setProfile(updatedUser);
    setEditForm(updatedUser);

    setIsEditModalOpen(false);

    window.dispatchEvent(
      new Event("userChange")
    );

  } catch (err) {
    console.error("Profile update failed:", err);
  }
};



  return (
    <>
      <Navbar toggleSidebar={toggleSidebar} />
      <div className="page-layout">
        <Sidebar isOpen={isSidebarOpen} />
        <main className="profile-page container main-content">
          <div className="ambient-bg" aria-hidden="true">
            <div className="ambient-glow"></div>
            <div className="ambient-glow glow-2"></div>
          </div>

          <div className="profile-header glass-card">
            <div className="profile-info-wrap">
              <div className="avatar-wrap">
                {
 profile.avatar ? (
   <img  src={profile.avatar}
     alt="User Avatar"
     className="profile-avatar"
   />
 ) : (
   <div className="profile-avatar-letter">
     {profile.username?.charAt(0).toUpperCase()}
   </div>
 )
}
              </div>
              <div className="profile-details">
                <h1>{profile.username}</h1>
                <p className="profile-email">{profile.email}</p>
              </div>
            </div>
            <button className="edit-profile-btn" onClick={() => setIsEditModalOpen(true)}>
              <FaEdit /> Edit Profile
            </button>
          </div>

          <section className="profile-section fade-in">
            <h2><FaGamepad /> Gaming Statistics</h2>
      <div className="stats-grid">
  {[
    {
      label: "Total Bookings",
      value: stats.totalBookings
    },
    {
      label: "Hours Played",
      value: stats.hoursPlayed
    },
    {
      label: "Favorite Zone",
      value: stats.favoriteZone
    },
    {
      label: "Tournaments",
      value: stats.tournaments
    },
    {
      label: "Total Orders",
      value: stats.totalOrders
    },
    {
      label: "Loyalty Points",
      value: stats.loyaltyPoints
    }
  ].map((stat, idx) => (
    <div key={idx} className="stat-card glass-card neon-border-cyan">
      <h3>{stat.value}</h3>
      <p>{stat.label}</p>
    </div>
  ))}
</div>
          </section>

          <section className="profile-section fade-in">
            <h2><FaTrophy /> Achievement Badges</h2>
            <div className="achievements-grid">
              {DUMMY_ACHIEVEMENTS.map((ach) => (
                <div key={ach.id} className="achievement-card glass-card">
                  <div className="achievement-icon">{ach.icon}</div>
                  <h4>{ach.title}</h4>
                  <p>{ach.desc}</p>
                </div>
              ))}
            </div>
          </section>

          <div className="profile-two-col">
            <section className="profile-section fade-in">
              <h2><FaHeart /> Favorite Zones</h2>
              <div className="fav-zones-grid">
                {DUMMY_FAV_ZONES.map(zone => (
                  <div key={zone.id} className="fav-zone-card glass-card neon-border-cyan">
                    <img src={zone.img} alt={zone.name} />
                    <h4>{zone.name}</h4>
                  </div>
                ))}
              </div>
            </section>

            <section className="profile-section fade-in">
              <h2><FaGift /> Rewards & Coupons</h2>
              <div className="rewards-list">
                {DUMMY_REWARDS.map(reward => (
                  <div key={reward.id} className="reward-item glass-card neon-border-orange">
                    <div className="reward-info">
                      <h4>{reward.title}</h4>
                      <span className="reward-type">{reward.type}</span>
                    </div>
                    <div className="reward-code">{reward.code}</div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <section className="profile-section fade-in">
            <h2><FaHistory /> Recent Booking History</h2>
            <div className="history-container glass-card">
              {history.length > 0 ? (
                <table className="history-table">
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>Time</th>
                      <th>Activity</th>
                    </tr>
                  </thead>
                 <tbody>
 {history.map((h, i) => (
  <tr key={i}>
    <td>
      {h.bookingDate || "-"}
    </td>

    <td>{h.bookingTime || "-"}</td>

    <td>{h.gameName || "-"}</td>

    <td>
      <span
        className={`status-badge ${
          h.status?.toLowerCase() || "approved"
        }`}
      >
        {h.status || "Approved"}
      </span>
    </td>
  </tr>
))}
</tbody>
                </table>
              ) : (
                <p className="no-history">No recent activity found.</p>
              )}
            </div>
          </section>
        </main>
      </div>

      {isEditModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content glass-modal profile-edit-modal">
            <h2 style={{ color: '#f8fafc', marginBottom: '24px' }}>Edit Profile</h2>
            <form onSubmit={handleEditSubmit}>
              <div className="avatar-upload">
                <img src={editForm.avatar} alt="Avatar Preview" />
                <label className="upload-btn">
                  <FaCamera /> Change Picture
                  <input
                    type="file"
                    accept="image/*"
                    hidden
                    onChange={handleImageUpload}
                  />
                </label>
              </div>
              <div className="form-grid" style={{ gap: '16px', display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
                <div className="form-group" style={{ marginBottom: '0' }}>
                  <label>Username</label>
                  <input type="text" value={editForm.username} onChange={e => setEditForm({...editForm, username: e.target.value})} required />
                </div>
                <div className="form-group" style={{ marginBottom: '0' }}>
                  <label>Email</label>
                  <input type="email" value={editForm.email} onChange={e => setEditForm({...editForm, email: e.target.value})} required />
                </div>
                <div className="form-group" style={{ gridColumn: 'span 2' }}>
                  <label>Date of Birth</label>
                  <input type="date" value={editForm.dob} onChange={e => setEditForm({...editForm, dob: e.target.value})} />
                </div>
                
               
              </div>
              <div className="modal-actions" style={{ marginTop: '24px', display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
                <button type="button" className="secondary" onClick={() => setIsEditModalOpen(false)}>Cancel</button>
                <button type="submit">Save Profile</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
export default UserProfile;