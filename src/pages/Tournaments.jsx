import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { useCart } from "../components/CartContext.jsx";
import "./Tournaments.css";
import axios from "axios";

const CATEGORIES = [
  "All",
  "PS5 Arena",
  "VR Zone",
  "Gaming PCs",
  "Racing Sims",
  "Arcade Zone",
  "Streaming Booth",
  "Esports Arena",
  "Party Gaming Room"
];

const getRelativeDate = (offsetDays) => {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toLocaleDateString("en-US", { month: "short", day: "2-digit" });
};

const DEFAULT_TOURNAMENTS = [
  // PS5 Arena
  { id: 1, category: "PS5 Arena", title: "FIFA Championship", date: getRelativeDate(1), time: "2:00 PM", prize: "₹10,000", fee: "₹299", joined: "24/32", status: "Upcoming", image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=600&q=80" },
  { id: 2, category: "PS5 Arena", title: "WWE Showdown", date: getRelativeDate(3), time: "6:00 PM", prize: "₹5,000", fee: "₹299", joined: "12/16", status: "Upcoming", image: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?auto=format&fit=crop&w=600&q=80" },
  { id: 3, category: "PS5 Arena", title: "Mortal Kombat Clash", date: getRelativeDate(0), time: "8:00 PM", prize: "₹5,000", fee: "₹299", joined: "32/32", status: "Live", image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=600&q=80" },
  { id: 4, category: "PS5 Arena", title: "Tekken Battle Night", date: getRelativeDate(-2), time: "7:00 PM", prize: "₹10,000", fee: "₹299", joined: "32/32", status: "Completed", image: "https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?auto=format&fit=crop&w=600&q=80" },

  // VR Zone
  { id: 5, category: "VR Zone", title: "VR Zombie Survival Challenge", date: getRelativeDate(2), time: "9:00 PM", prize: "VR Headset", fee: "₹599", joined: "8/16", status: "Upcoming", image: "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?auto=format&fit=crop&w=600&q=80" },
  { id: 6, category: "VR Zone", title: "Beat Saber Tournament", date: getRelativeDate(0), time: "5:00 PM", prize: "₹5,000", fee: "₹299", joined: "16/16", status: "Live", image: "https://images.unsplash.com/photo-1593508512255-86ab42a8e620?auto=format&fit=crop&w=600&q=80" },
  { id: 7, category: "VR Zone", title: "VR Racing Challenge", date: getRelativeDate(6), time: "4:00 PM", prize: "₹5,000", fee: "₹299", joined: "14/20", status: "Upcoming", image: "https://images.unsplash.com/photo-1617802690992-15d93263d3a9?auto=format&fit=crop&w=600&q=80" },

  // Gaming PCs
  { id: 8, category: "Gaming PCs", title: "Valorant Tournament", date: getRelativeDate(0), time: "1:00 PM", prize: "₹25,000", fee: "₹999/Team", joined: "16/16", status: "Live", image: "https://images.unsplash.com/photo-1598550476439-6847785fcea6?auto=format&fit=crop&w=600&q=80" },
  { id: 9, category: "Gaming PCs", title: "CS2 Championship", date: getRelativeDate(4), time: "12:00 PM", prize: "₹15,000", fee: "₹999/Team", joined: "10/16", status: "Upcoming", image: "https://images.unsplash.com/photo-1587831990711-23ca6441447b?auto=format&fit=crop&w=600&q=80" },
  { id: 10, category: "Gaming PCs", title: "Fortnite Battle Cup", date: getRelativeDate(9), time: "3:00 PM", prize: "₹10,000", fee: "₹299", joined: "45/100", status: "Upcoming", image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=600&q=80" },
  { id: 11, category: "Gaming PCs", title: "Dota 2 Clash", date: getRelativeDate(-12), time: "10:00 AM", prize: "₹25,000", fee: "₹999/Team", joined: "16/16", status: "Completed", image: "https://images.unsplash.com/photo-1603481546238-487240415921?auto=format&fit=crop&w=600&q=80" },

  // Racing Sims
  { id: 12, category: "Racing Sims", title: "F1 Time Trial", date: getRelativeDate(0), time: "6:00 PM", prize: "Pro Steering Wheel", fee: "₹399", joined: "12/20", status: "Live", image: "https://images.unsplash.com/photo-1614200187524-dc4b892acf16?auto=format&fit=crop&w=600&q=80" },
  { id: 13, category: "Racing Sims", title: "Need for Speed Race Night", date: getRelativeDate(2), time: "8:00 PM", prize: "₹5,000", fee: "₹299", joined: "8/12", status: "Upcoming", image: "https://images.unsplash.com/photo-1547394765-185e1e68f34e?auto=format&fit=crop&w=600&q=80" },
  { id: 14, category: "Racing Sims", title: "Gran Turismo Challenge", date: getRelativeDate(12), time: "5:00 PM", prize: "₹10,000", fee: "₹399", joined: "10/16", status: "Upcoming", image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=600&q=80" },

  // Arcade Zone
  { id: 15, category: "Arcade Zone", title: "Pacman High Score Contest", date: getRelativeDate(1), time: "All Day", prize: "₹5,000 Arcade Credit", fee: "Free", joined: "55/100", status: "Upcoming", image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=600&q=80" },
  { id: 16, category: "Arcade Zone", title: "Retro Gaming Night", date: getRelativeDate(5), time: "7:00 PM", prize: "Exclusive Merch", fee: "₹299", joined: "20/30", status: "Upcoming", image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=600&q=80" },
  { id: 17, category: "Arcade Zone", title: "Street Fighter Arcade Clash", date: getRelativeDate(0), time: "6:00 PM", prize: "₹5,000", fee: "₹299", joined: "16/16", status: "Live", image: "https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?auto=format&fit=crop&w=600&q=80" },

  // Streaming Booth
  { id: 18, category: "Streaming Booth", title: "Live Streaming Competition", date: getRelativeDate(3), time: "12:00 PM", prize: "Pro Mic Setup", fee: "₹499", joined: "6/10", status: "Upcoming", image: "https://images.unsplash.com/photo-1522327646852-4e28586a40dd?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8TGl2ZSUyMFN0cmVhbWluZyUyMENvbXBldGl0aW9ufGVufDB8fDB8fHww"},
  { id: 19, category: "Streaming Booth", title: "Best Stream Setup Contest", date: getRelativeDate(-17), time: "3:00 PM", prize: "₹10,000", fee: "Free", joined: "15/15", status: "Completed", image: "https://images.unsplash.com/photo-1616588589676-62b3bd4ff6d2?auto=format&fit=crop&w=600&q=80" },
  { id: 20, category: "Streaming Booth", title: "Twitch Creator Night", date: getRelativeDate(16), time: "8:00 PM", prize: "Sponsorship Deal", fee: "₹499", joined: "18/25", status: "Upcoming", image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=600&q=80" },

  // Esports Arena
  { id: 21, category: "Esports Arena", title: "LAN Tournament", date: getRelativeDate(19), time: "10:00 AM", prize: "₹50,000", fee: "₹1999/Team", joined: "12/32", status: "Upcoming", image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=600&q=80" },
  { id: 22, category: "Esports Arena", title: "College Esports Cup", date: getRelativeDate(24), time: "9:00 AM", prize: "₹25,000", fee: "₹999/Team", joined: "8/16", status: "Upcoming", image: "https://images.unsplash.com/photo-1598550476439-6847785fcea6?auto=format&fit=crop&w=600&q=80" },
  { id: 23, category: "Esports Arena", title: "BGMI Squad Tournament", date: getRelativeDate(0), time: "4:00 PM", prize: "₹15,000", fee: "₹999/Team", joined: "20/20", status: "Live", image: "https://images.unsplash.com/photo-1603481546238-487240415921?auto=format&fit=crop&w=600&q=80" },
  { id: 24, category: "Esports Arena", title: "Valorant LAN Finals", date: getRelativeDate(39), time: "11:00 AM", prize: "₹100,000", fee: "₹2999/Team", joined: "14/16", status: "Upcoming", image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=600&q=80" },

  // Party Gaming Room
  { id: 25, category: "Party Gaming Room", title: "Birthday Gaming Party", date: getRelativeDate(1), time: "7:00 PM", prize: "Free Lounge Pass", fee: "₹299", joined: "12/15", status: "Upcoming", image: "https://images.unsplash.com/photo-1560253023-3ec5d502959f?auto=format&fit=crop&w=600&q=80" },
  { id: 26, category: "Party Gaming Room", title: "Friends Tournament Night", date: getRelativeDate(0), time: "9:00 PM", prize: "₹5,000 Food Credit", fee: "₹999/Group", joined: "5/5", status: "Live", image: "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?auto=format&fit=crop&w=600&q=80" },
  { id: 27, category: "Party Gaming Room", title: "Multiplayer Party Sessions", date: getRelativeDate(5), time: "8:00 PM", prize: "₹5,000", fee: "₹299", joined: "20/40", status: "Upcoming", image: "https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?auto=format&fit=crop&w=600&q=80" }
];

function Tournaments() {
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(() => {
    return localStorage.getItem("sidebarOpen") === "true";
  });
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeStatus, setActiveStatus] = useState("All");
  const [tournaments, setTournaments] = useState([]);
  const [user, setUser] = useState({});
  const { cartItems, addToCart } = useCart();
  const [registeredList, setRegisteredList] = useState([]);
  const [toastMessage, setToastMessage] = useState("");
  
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [selectedTournamentForView, setSelectedTournamentForView] = useState(null);
  const [tournamentRegistrations, setTournamentRegistrations] = useState([]);
const loadTournaments = async () => {
  try {
    const response = await axios.get(
      "http://localhost:8080/tournaments/all"
    );

    console.log("MYSQL TOURNAMENTS:", response.data);

   const backendTournaments = await Promise.all(
  response.data.map(async (t) => {

    const countRes = await axios.get(
      `http://localhost:8080/tournaments/count/${encodeURIComponent(t.title)}`
    );

    const maxPlayers =
      t.joinedPlayers?.split("/")[1] || 32;

    return {
      id: t.id,
      title: t.title,
      category: t.category,
      date: t.date,
      time: t.time,
      prize: t.prize,
      fee: t.fee,
      joined: `${countRes.data}/${maxPlayers}`,
      status: t.status,
      image: t.image
    };
  })
);

const allTournaments = [
  ...DEFAULT_TOURNAMENTS,
  ...backendTournaments
];

setTournaments(allTournaments);

const storedUser = JSON.parse(localStorage.getItem("user")) || {};
if (storedUser.email || storedUser.username) {
  const regResponse = await axios.get("http://localhost:8080/tournaments");
  const userRegs = regResponse.data.filter(
    (reg) => reg.email === storedUser.email || reg.fullName === storedUser.username
  );
  
  const registeredTitles = userRegs.map(reg => reg.tournamentName);
  const registeredIds = allTournaments.filter(t => registeredTitles.includes(t.title)).map(t => t.id);
  setRegisteredList(registeredIds);
  localStorage.setItem("user_registered_tournaments", JSON.stringify(registeredIds));
}

  } catch (error) {
    console.error(error);
  }
};
  useEffect(() => {
  const storedUser = JSON.parse(localStorage.getItem("user")) || {};
  setUser(storedUser);

  setRegisteredList(
    JSON.parse(localStorage.getItem("user_registered_tournaments")) || []
  );

  loadTournaments();
}, []);

  const toggleSidebar = () => {
    setIsSidebarOpen((prev) => {
      const newState = !prev;
      localStorage.setItem("sidebarOpen", String(newState));
      return newState;
    });
  };

  const isAdmin = user.role === "admin";
  const filteredTournaments = tournaments.filter(t => {
    const categoryMatch = activeCategory === "All" || t.category === activeCategory;
    const statusMatch = activeStatus === "All" || t.status === activeStatus;
    return categoryMatch && statusMatch;
  });
    
  const displayedTournaments = filteredTournaments.filter(t => isAdmin || t.status !== "Completed");

  const handleViewRegistrations = async (t) => {

  setSelectedTournamentForView(t);

  try {

    const response = await axios.get(
      "http://localhost:8080/tournaments"
    );

    const tourneyRegs = response.data.filter(
      reg => reg.tournamentName === t.title
    );

    setTournamentRegistrations(tourneyRegs);

    setIsViewModalOpen(true);

  } catch (error) {
    console.error(error);
  }
};

  const [isRegModalOpen, setIsRegModalOpen] = useState(false);
  const [selectedTournament, setSelectedTournament] = useState(null);
  const [regFormData, setRegFormData] = useState({ fullName: "", gamerTag: "", email: "", phone: "", teamName: "", playersCount: 1 });

  const handleRegisterClick = (t) => {
    setSelectedTournament(t);
    setRegFormData({ fullName: "", gamerTag: "", email: "", phone: "", teamName: "", playersCount: 1 });
    setIsRegModalOpen(true);
  };

const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    try {
    console.log("Registering Tournament:", selectedTournament);
  await axios.post(
    "http://localhost:8080/tournaments/register",
    {
      tournamentName: selectedTournament.title,
      fullName: regFormData.fullName,
      gamerTag: regFormData.gamerTag,
      email: regFormData.email,
      phone: regFormData.phone,
      teamName: regFormData.teamName,
      playersCount: regFormData.playersCount
    }
  );

  console.log("Tournament Registration Saved");
} catch (error) {
  console.error(error);
}
    addToCart({
      id: `tourney-${selectedTournament.id}`,
      type: "Tournament",
      name: selectedTournament.title,
      game: selectedTournament.category,
      date: selectedTournament.date,
      time: selectedTournament.time,
      price: parseFloat(selectedTournament.fee.replace(/[^0-9.-]+/g, '')) || 0,
      quantity: 1,
      formData: regFormData
    });

    const updated = tournaments.map(t => {
      if (t.id === selectedTournament.id) {
        const parts = t.joined.toString().split('/');
        let cur = parseInt(parts[0]) || 0;
        let max = parts[1] || t.maxPlayers || 32;
        let newCount = cur + regFormData.playersCount;
        if (newCount > max) newCount = max;
        return { ...t, joined: `${newCount}/${max}` };
      }
      return t;
    });
    setTournaments(updated);
    localStorage.setItem(
  "frontend_tournaments",
  JSON.stringify(updated.filter(t => t.id <= 27))
);
    localStorage.setItem("tournaments", JSON.stringify(updated));

    const regList = JSON.parse(localStorage.getItem("user_registered_tournaments")) || [];
    if(!regList.includes(selectedTournament.id)) {
      regList.push(selectedTournament.id);
      localStorage.setItem("user_registered_tournaments", JSON.stringify(regList));
      setRegisteredList(regList);
    }

    setIsRegModalOpen(false);
    setToastMessage(`Successfully Registered for ${selectedTournament.title}!`);
    setTimeout(() => setToastMessage(""), 4000);
  };

  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);
  const [editingTournament, setEditingTournament] = useState(null);
  const [tournamentToDelete, setTournamentToDelete] = useState(null);
  const [adminFormData, setAdminFormData] = useState({
    title: "", category: "PS5 Arena", date: "", time: "", prize: "", fee: "", maxPlayers: "32", image: "", status: "Upcoming"
  });

  const handleAdminAdd = () => {
    setEditingTournament(null);
    setAdminFormData({ title: "", category: "PS5 Arena", date: "", time: "", prize: "", fee: "", maxPlayers: "32", image: "", status: "Upcoming" });
    setIsAdminModalOpen(true);
  };

  const handleAdminEdit = (t) => {
    setEditingTournament(t.id);
    let maxP = 32;
    if(t.joined && t.joined.toString().includes('/')) {
      maxP = t.joined.split('/')[1];
    }
    setAdminFormData({
      title: t.title, category: t.category, date: t.date, time: t.time,
      prize: t.prize, fee: t.fee, maxPlayers: maxP, image: t.image, status: t.status
    });
    setIsAdminModalOpen(true);
  };

  const handleAdminDelete = (id) => {
    setTournamentToDelete(id);
  };

 const confirmDelete = async () => {
  if (!tournamentToDelete) return;

  try {
    await axios.delete(
      `http://localhost:8080/tournaments/${tournamentToDelete}`
    );

    await loadTournaments();

    setTournamentToDelete(null);

  } catch (error) {
    console.error(error);
    alert("Failed to delete tournament");
  }
};

 const handleAdminSubmit = async (e) => {
  e.preventDefault();

  try {

    const tournamentData = {
      title: adminFormData.title,
      category: adminFormData.category,
      date: adminFormData.date,
      time: adminFormData.time,
      prize: adminFormData.prize,
      fee: adminFormData.fee,
      joinedPlayers: `0/${adminFormData.maxPlayers}`,
      image: adminFormData.image,
      status: adminFormData.status
    };

    if (editingTournament && editingTournament <= 27) {

  const updated = tournaments.map(t =>
    t.id === editingTournament
      ? {
          ...t,
          title: adminFormData.title,
          category: adminFormData.category,
          date: adminFormData.date,
          time: adminFormData.time,
          prize: adminFormData.prize,
          fee: adminFormData.fee,
          image: adminFormData.image,
          status: adminFormData.status
        }
      : t
  );

  setTournaments(updated);

  localStorage.setItem(
    "frontend_tournaments",
    JSON.stringify(updated.filter(t => t.id <= 27))
  );

  setIsAdminModalOpen(false);

  return;
}

else if (editingTournament) {

  await axios.put(
    `http://localhost:8080/tournaments/${editingTournament}`,
    tournamentData
  );

  await loadTournaments();
}

else {

  await axios.post(
    "http://localhost:8080/tournaments",
    tournamentData
  );

  await loadTournaments();
}

setIsAdminModalOpen(false);
await loadTournaments();
setIsAdminModalOpen(false);

  } catch (error) {
    console.error(error);
    alert("Failed to save tournament");
  }
};

  return (
    <>
      <Navbar toggleSidebar={toggleSidebar} />
      <div className="page-layout">
        <style>{`
          .glass-modal {
            background: rgba(15, 23, 42, 0.75) !important;
            backdrop-filter: blur(16px) !important;
            border: 1px solid rgba(56, 189, 248, 0.25) !important;
            box-shadow: 0 0 40px rgba(0, 0, 0, 0.6) !important;
            animation: fadeInScale 0.3s ease-out;
          }
          @keyframes fadeInScale {
            from { opacity: 0; transform: scale(0.95); }
            to { opacity: 1; transform: scale(1); }
          }
          .toast-notification {
            position: fixed;
            bottom: 30px;
            right: 30px;
            background: rgba(16, 185, 129, 0.95);
            color: white;
            padding: 16px 24px;
            border-radius: 8px;
            box-shadow: 0 10px 25px rgba(0,0,0,0.3);
            z-index: 1000;
            animation: slideInRight 0.4s cubic-bezier(0.16, 1, 0.3, 1);
            backdrop-filter: blur(10px);
            border: 1px solid rgba(255,255,255,0.2);
            font-weight: 500;
          }
          @keyframes slideInRight {
            from { opacity: 0; transform: translateX(100px); }
            to { opacity: 1; transform: translateX(0); }
          }
          .register-btn.registered {
            background: #10b981 !important;
            color: white !important;
            border-color: #10b981 !important;
            box-shadow: 0 0 15px rgba(16, 185, 129, 0.4) !important;
          }
          .admin-actions {
            display: flex;
            gap: 10px;
            margin-top: 15px;
          }
          .admin-actions button {
            flex: 1;
            padding: 8px;
            border-radius: 6px;
            font-size: 0.85rem;
            cursor: pointer;
            border: none;
            transition: all 0.2s;
          }
          .admin-actions .edit-btn {
            background: rgba(56, 189, 248, 0.1);
            color: #38bdf8;
            border: 1px solid rgba(56, 189, 248, 0.3);
          }
          .admin-actions .edit-btn:hover {
            background: rgba(56, 189, 248, 0.2);
          }
          .admin-actions .delete-btn {
            background: rgba(248, 113, 113, 0.1);
            color: #f87171;
            border: 1px solid rgba(248, 113, 113, 0.3);
          }
          .admin-actions .delete-btn:hover {
            background: rgba(248, 113, 113, 0.2);
          }
          .admin-actions .view-btn {
            background: rgba(16, 185, 129, 0.1);
            color: #10b981;
            border: 1px solid rgba(16, 185, 129, 0.3);
          }
          .admin-actions .view-btn:hover {
            background: rgba(16, 185, 129, 0.2);
          }
          .tournaments-header {
            background: rgba(30, 41, 59, 0.6);
            border: 1px solid rgba(56, 189, 248, 0.2);
            border-radius: 12px;
            padding: 24px;
            margin-bottom: 30px;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
            backdrop-filter: blur(10px);
          }
          .tournament-grid {
            display: grid !important;
            grid-template-columns: repeat(auto-fill, minmax(min(100%, 320px), 1fr)) !important;
            gap: 24px !important;
          }
          .filters-row {
            display: flex;
            justify-content: space-between;
            margin-bottom: 30px;
            gap: 20px;
          }
          @media (max-width: 600px) {
            .filters-row {
              flex-direction: column;
            }
          }
          .filter-group {
            display: flex;
            flex-direction: column;
            gap: 8px;
            flex: 1;
            max-width: 300px;
          }
          .filter-group label {
            font-size: 0.85rem;
            color: #94a3b8;
            text-transform: uppercase;
            letter-spacing: 1px;
            font-weight: 600;
          }
          .filter-dropdown {
            background: rgba(15, 23, 42, 0.6) url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="%2338bdf8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>') no-repeat right 16px center;
            background-size: 16px;
            border: 1px solid rgba(56, 189, 248, 0.3);
            color: #f8fafc;
            padding: 12px 40px 12px 16px;
            border-radius: 8px;
            font-size: 1rem;
            cursor: pointer;
            transition: all 0.2s ease;
            backdrop-filter: blur(5px);
            width: 100%;
            box-sizing: border-box;
            appearance: none;
          }
          .filter-dropdown:focus {
            outline: none;
            border-color: #38bdf8;
            box-shadow: 0 0 15px rgba(56, 189, 248, 0.4);
          }
          .filter-dropdown option {
            background: #0f172a;
            color: #f8fafc;
          }
          .form-group select {
            box-sizing: border-box;
            appearance: none;
            width: 100%;
            background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="%2338bdf8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>');
            background-repeat: no-repeat;
            background-position: right 12px center;
            background-size: 16px;
            padding-right: 36px;
          }
          .leaderboard-action-btn {
            background: linear-gradient(135deg, #10b981, #059669);
            color: #fff;
            border: none;
            padding: 12px 24px;
            border-radius: 8px;
            font-size: 1rem;
            font-weight: bold;
            cursor: pointer;
            box-shadow: 0 0 20px rgba(16, 185, 129, 0.6), inset 0 0 10px rgba(255, 255, 255, 0.2);
            text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
            transition: all 0.3s ease;
            display: inline-flex;
            align-items: center;
            gap: 8px;
            animation: pulse-green 2s infinite;
          }
          .leaderboard-action-btn:hover {
            transform: translateY(-2px) scale(1.05);
            box-shadow: 0 0 30px rgba(16, 185, 129, 0.8), inset 0 0 15px rgba(255, 255, 255, 0.4);
          }
          @keyframes pulse-green {
            0% { box-shadow: 0 0 15px rgba(16, 185, 129, 0.5); }
            50% { box-shadow: 0 0 25px rgba(16, 185, 129, 0.9); }
            100% { box-shadow: 0 0 15px rgba(16, 185, 129, 0.5); }
          }
        `}</style>
        <Sidebar isOpen={isSidebarOpen} />
        <main className="tournaments-page container main-content">
          <header className="tournaments-header">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <span className="eyebrow">Compete & Win</span>
                <h1>Lounge Tournaments</h1>
              </div>
              <div style={{ display: 'flex', gap: '15px', marginTop: '10px', flexWrap: 'wrap' }}>
                <button className="leaderboard-action-btn" onClick={() => navigate('/leaderboard')}>🏆 View Leaderboard & Winners</button>
                {isAdmin && (
                  <button className="add-food-btn" onClick={handleAdminAdd}>+ Add Tournament</button>
                )}
              </div>
            </div>
            <p>Join exclusive events across our premium gaming zones. Prove your skills and claim the prize pool.</p>
          </header>
          
          <div className="filters-row">
            <div className="filter-group">
              <label>Select Game Zone</label>
              <select 
                className="filter-dropdown" 
                value={activeCategory} 
                onChange={(e) => setActiveCategory(e.target.value)}
              >
                {CATEGORIES.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label>Tournament Status</label>
              <select 
                className="filter-dropdown" 
                value={activeStatus} 
                onChange={(e) => setActiveStatus(e.target.value)}
              >
                <option value="All">All</option>
                <option value="Upcoming">Upcoming</option>
                <option value="Live">Live</option>
              </select>
            </div>
          </div>

          {displayedTournaments.length === 0 ? (
            <div className="empty-tournaments">
              <h2>No tournaments currently scheduled for {activeCategory}.</h2>
              <p>Check back soon for new events!</p>
            </div>
          ) : (
            <div className="tournament-grid">
              {displayedTournaments.map((t) => (
                <div className="tournament-card" key={t.id}>
                  <div className="tournament-image-wrapper">
                    <div className={`status-badge ${t.status.toLowerCase()}`}>
                      {t.status === "Live" && <span className="pulse-dot"></span>}
                      {t.status}
                    </div>
                    <img src={t.image} alt={t.title} loading="lazy" />
                  </div>
                  <div className="tournament-info">
                    <span className="tournament-category">{t.category}</span>
                    <h3>{t.title}</h3>
                    
                    <div className="tourney-details">
                      <div className="tourney-row">
                        <span className="tourney-icon">📅</span>
                        <span>{t.date} @ {t.time}</span>
                      </div>
                      <div className="tourney-row">
                        <span className="tourney-icon">🏆</span>
                        <span>Prize Pool: <span className="highlight-prize">{t.prize}</span></span>
                      </div>
                      <div className="tourney-row">
                        <span className="tourney-icon">🎟️</span>
                        <span>Entry: <span className="highlight-fee">{t.fee}</span></span>
                      </div>
                      <div className="tourney-row">
                        <span className="tourney-icon">👥</span>
                        <span>Joined: {t.joined}</span>
                      </div>
                    </div>

                    {!isAdmin && t.status === "Upcoming" && (
                      <button 
                        className={`register-btn ${registeredList.includes(t.id) ? 'registered' : ''}`} 
                        disabled={registeredList.includes(t.id)}
                        onClick={() => handleRegisterClick(t)}
                      >
                        {registeredList.includes(t.id) ? "Registered ✓" : "Register Now"}
                      </button>
                    )}
                    {isAdmin && (
                      <div className="admin-actions">
                        <button className="view-btn" onClick={() => handleViewRegistrations(t)}>View</button>
                        <button className="edit-btn" onClick={() => handleAdminEdit(t)}>Edit</button>
                        <button className="delete-btn" onClick={() => handleAdminDelete(t.id)}>Delete</button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>

      {isRegModalOpen && selectedTournament && (
        <div className="modal-overlay">
          <div className="modal-content glass-modal">
            <h2>Register for {selectedTournament.title}</h2>
            <form onSubmit={handleRegisterSubmit}>
              <div className="form-group">
                <label>Full Name</label>
                <input type="text" required value={regFormData.fullName} onChange={e => setRegFormData({...regFormData, fullName: e.target.value})} placeholder="Enter your full name" />
              </div>
              <div className="form-group">
                <label>Gamer Tag / Username</label>
                <input type="text" required value={regFormData.gamerTag} onChange={e => setRegFormData({...regFormData, gamerTag: e.target.value})} placeholder="Your game username" />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input type="email" required value={regFormData.email} onChange={e => setRegFormData({...regFormData, email: e.target.value})} placeholder="email@example.com" />
              </div>
              <div className="form-group">
                <label>Phone Number</label>
                <input type="tel" required value={regFormData.phone} onChange={e => setRegFormData({...regFormData, phone: e.target.value})} placeholder="+1 (555) 000-0000" />
              </div>
              <div className="form-group">
                <label>Team Name (Optional)</label>
                <input type="text" value={regFormData.teamName} onChange={e => setRegFormData({...regFormData, teamName: e.target.value})} placeholder="If joining as a team" />
              </div>
              <div className="form-group">
                <label>Number of Players Registering</label>
                <input type="number" min="1" required value={regFormData.playersCount} onChange={e => setRegFormData({...regFormData, playersCount: parseInt(e.target.value) || 1})} />
              </div>
              <div className="modal-actions">
                <button type="button" className="cancel-btn" onClick={() => setIsRegModalOpen(false)}>Cancel</button>
                <button type="submit" className="save-btn">Add to Cart</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {isAdminModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content glass-modal large-modal">
            <h2>{editingTournament ? "Edit Tournament" : "Add Tournament"}</h2>
            <form onSubmit={handleAdminSubmit}>
              <div className="form-grid">
                <div className="form-group">
                  <label>Tournament Name</label>
                  <input type="text" required value={adminFormData.title} onChange={e => setAdminFormData({...adminFormData, title: e.target.value})} placeholder="e.g. Winter Cup" />
                </div>
                <div className="form-group">
                  <label>Gaming Zone</label>
                  <select value={adminFormData.category} onChange={e => setAdminFormData({...adminFormData, category: e.target.value})}>
                    {CATEGORIES.filter(c => c !== "All").map(cat => <option key={cat} value={cat}>{cat}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label>Date</label>
                  <input type="text" required value={adminFormData.date} onChange={e => setAdminFormData({...adminFormData, date: e.target.value})} placeholder="e.g. Oct 15" />
                </div>
                <div className="form-group">
                  <label>Time</label>
                  <input type="text" required value={adminFormData.time} onChange={e => setAdminFormData({...adminFormData, time: e.target.value})} placeholder="e.g. 2:00 PM" />
                </div>
                <div className="form-group">
                  <label>Prize Pool</label>
                  <input type="text" required value={adminFormData.prize} onChange={e => setAdminFormData({...adminFormData, prize: e.target.value})} placeholder="e.g. ₹10,000" />
                </div>
                <div className="form-group">
                  <label>Entry Fee</label>
                  <input type="text" required value={adminFormData.fee} onChange={e => setAdminFormData({...adminFormData, fee: e.target.value})} placeholder="e.g. ₹299 or Free" />
                </div>
                <div className="form-group">
                  <label>Maximum Players</label>
                  <input type="number" required min="2" value={adminFormData.maxPlayers} onChange={e => setAdminFormData({...adminFormData, maxPlayers: e.target.value})} />
                </div>
                <div className="form-group">
                  <label>Status</label>
                  <select value={adminFormData.status} onChange={e => setAdminFormData({...adminFormData, status: e.target.value})}>
                    <option value="Upcoming">Upcoming</option>
                    <option value="Live">Live</option>
                    <option value="Completed">Completed</option>
                  </select>
                </div>
                <div className="form-group full-width">
                  <label>Banner Image URL</label>
                  <input type="url" required value={adminFormData.image} onChange={e => setAdminFormData({...adminFormData, image: e.target.value})} placeholder="https://..." />
                </div>
              </div>
              <div className="modal-actions">
                <button type="button" className="cancel-btn" onClick={() => setIsAdminModalOpen(false)}>Cancel</button>
                <button type="submit" className="save-btn">Save Tournament</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {isViewModalOpen && selectedTournamentForView && (
        <div className="modal-overlay">
          <div className="modal-content glass-modal large-modal">
            <h2>Registrations for {selectedTournamentForView.title}</h2>
            <div className="table-responsive" style={{ marginTop: '20px', maxHeight: '400px', overflowY: 'auto' }}>
              <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse', color: '#f8fafc' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                    <th style={{ padding: '10px' }}>Name</th>
                    <th style={{ padding: '10px' }}>Gamer Tag</th>
                    <th style={{ padding: '10px' }}>Email</th>
                    <th style={{ padding: '10px' }}>Phone</th>
                    <th style={{ padding: '10px' }}>Team</th>
                    <th style={{ padding: '10px' }}>Players</th>
                  </tr>
                </thead>
                <tbody>
                  {tournamentRegistrations.length === 0 ? (
                    <tr>
                      <td colSpan="5" style={{ padding: '20px', textAlign: 'center', color: '#94a3b8' }}>No registrations yet.</td>
                    </tr>
                  ) : (
                    tournamentRegistrations.map((reg, idx) => (
                      <tr key={idx} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                       <td style={{ padding: '10px' }}>{reg.fullName}</td>
<td style={{ padding: '10px' }}>{reg.gamerTag}</td>
<td style={{ padding: '10px' }}>{reg.email}</td>
<td style={{ padding: '10px' }}>{reg.phone}</td>
<td style={{ padding: '10px' }}>{reg.teamName || '-'}</td>
<td style={{ padding: '10px' }}>
  {reg.playersCount || 1}
</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
            <div className="modal-actions" style={{ marginTop: '20px' }}>
              <button type="button" className="cancel-btn" onClick={() => setIsViewModalOpen(false)}>Close</button>
            </div>
          </div>
        </div>
      )}

      {tournamentToDelete && (
        <div className="modal-overlay">
          <div className="modal-content glass-modal" style={{ maxWidth: '400px', textAlign: 'center' }}>
            <h2 style={{ marginBottom: '15px' }}>Confirm Deletion</h2>
            <p style={{ marginBottom: '25px', color: '#cbd5e1', lineHeight: '1.6' }}>Are you sure you want to delete this tournament?</p>
            <div className="modal-actions" style={{ justifyContent: 'center' }}>
              <button type="button" className="cancel-btn" onClick={() => setTournamentToDelete(null)}>Cancel</button>
              <button type="button" className="delete-btn" onClick={confirmDelete} style={{ background: 'rgba(248, 113, 113, 0.1)', color: '#f87171', border: '1px solid rgba(248, 113, 113, 0.3)', padding: '10px 20px', borderRadius: '8px', cursor: 'pointer', transition: 'all 0.2s', fontWeight: 'bold' }}>Delete</button>
            </div>
          </div>
        </div>
      )}

      {toastMessage && (
        <div className="toast-notification">
          ✓ {toastMessage}
        </div>
      )}
    </>
  );
}

export default Tournaments;