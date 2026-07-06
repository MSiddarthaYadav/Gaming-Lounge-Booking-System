import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { DEFAULT_GAME_ZONES, DEFAULT_TIME_SLOTS, DEFAULTS_VERSION } from "../data/defaults";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import "./BookSession.css";
import { useCart } from "../components/CartContext.jsx";
import bg1 from "../assets/login-slides/gaming-pc-lounge.png";
import bg2 from "../assets/login-slides/console-lounge.png";
import bg3 from "../assets/login-slides/vr-racing-lounge.png";
import axios from "axios";

const BACKGROUNDS = [bg1, bg2, bg3];

function BookSession() {
  const [game, setGame] = useState("");
  const [date, setDate] = useState(null);
  const [time, setTime] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [games, setGames] = useState([]);
  const [times, setTimes] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [availableTimes, setAvailableTimes] = useState([]);
  const { cartItems, addToCart } = useCart();
  const [bgIndex, setBgIndex] = useState(0);

  const [isSidebarOpen, setIsSidebarOpen] = useState(() => {
    return localStorage.getItem("sidebarOpen") === "true";
  });

  useEffect(() => {
  axios.get("http://localhost:8080/bookings")
    .then((response) => {
      setBookings(response.data);
    })
    .catch((error) => {
      console.error("Error loading bookings", error);
    });
}, []);
  const toggleSidebar = () => {
    setIsSidebarOpen((prev) => {
      const newState = !prev;
      localStorage.setItem("sidebarOpen", String(newState));
      return newState;
    });
  };

  useEffect(() => {
    const storedGames = JSON.parse(localStorage.getItem("gameZones"));
    const storedTimes = JSON.parse(localStorage.getItem("timeSlots"));
    const storedVersion = Number(localStorage.getItem("defaultsVersion"));
    const shouldResetDefaults = storedVersion !== DEFAULTS_VERSION;

    const gamesToSet = shouldResetDefaults || !Array.isArray(storedGames)
      ? [...DEFAULT_GAME_ZONES]
      : [...new Set(storedGames)];
    localStorage.setItem("gameZones", JSON.stringify(gamesToSet));
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setGames(gamesToSet);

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

  // Dynamically filter time slots based on existing bookings and current cart
  useEffect(() => {
    if (!date || !game) {
      setAvailableTimes(times);
      return;
    }

    const formattedDate = date.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
    });


   const available = times.filter((t) => {

  const isBooked = bookings.some(
    (b) =>
      b.bookingDate === formattedDate &&
      b.gameName === game &&
      b.bookingTime === t
  );

  const isInCart = cartItems.some(
    (item) =>
      item.type === "Session" &&
      item.date === formattedDate &&
      item.game === game &&
      item.time === t
  );

  // Hide past times for today's date
  const now = new Date();

  const selectedDate = date.toDateString();
  const todayDate = new Date().toDateString();

  let isPastTime = false;

  if (selectedDate === todayDate) {
    const [timePart, period] = t.split(" ");
    let [hours, minutes] = timePart.split(":").map(Number);

    if (period === "PM" && hours !== 12) hours += 12;
    if (period === "AM" && hours === 12) hours = 0;

    const slotTime = new Date();
    slotTime.setHours(hours, minutes, 0, 0);

    isPastTime = slotTime <= now;
  }

  return !isBooked && !isInCart && !isPastTime;
});
    setAvailableTimes(available);
    if (time && !available.includes(time)) {
      setTime("");
    }
}, [date, game, times, cartItems, time, bookings]);

  const handleBooking = async () => {
  if (!game || !date || !time) {
    setMessage("Please select a game zone, date, and time slot.");
    setMessageType("error");
    return;
  }

  const user = JSON.parse(localStorage.getItem("user"));

  const formattedDate = date.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });

  addToCart({
  id: Date.now(),
  type: "Session",
  name: game,
  game: game,
  date: formattedDate,
  time: time,
  price: 299, // your session price
  quantity: 1
});

setMessage("Added to cart successfully!");
setMessageType("success");

setGame("");
setDate(null);
setTime("");
};

  return (
    <>
      <Navbar toggleSidebar={toggleSidebar} />
      <div className="page-layout">
        <Sidebar isOpen={isSidebarOpen} />
        <main className="book-session-page container main-content">
          <style>{`
            .book-session-page.main-content {
              position: relative;
              overflow: hidden;
              display: flex;
              justify-content: center;
              align-items: center;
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
            .book-session-page .reserve-card {
              position: relative;
              z-index: 1;
              background: rgba(15, 23, 42, 0.75);
              backdrop-filter: blur(24px);
              border: 1px solid rgba(56, 189, 248, 0.4);
              box-shadow: 0 0 40px rgba(0, 0, 0, 0.8), 0 0 15px rgba(56, 189, 248, 0.2);
            }
          `}</style>
          <div className="book-session-bg-wrapper">
            {BACKGROUNDS.map((bg, idx) => (
              <div
                key={idx}
                className={`book-session-bg-slide ${idx === bgIndex ? 'active' : ''}`}
                style={{ backgroundImage: `url(${bg})` }}
              />
            ))}
          </div>
        <div className="reserve-card">
          <span className="eyebrow">Reserve Your Session</span>
          <h2>Book a premium gaming slot</h2>
          <p>Choose your zone, pick a time, and lock in your lounge session.</p>

          <div className="form-row">
            <label className="form-label">Game Zone</label>
            <select className="form-select" value={game} onChange={(e) => setGame(e.target.value)}>
              <option value="">Select Game Zone</option>
              {games.map((option) => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
          </div>

          <div className="form-row">
            <label className="form-label">Date</label>
            <DatePicker
              selected={date}
              onChange={(date) => setDate(date)}
              minDate={new Date()}
              dateFormat="EEE, MMM dd"
              placeholderText="Select a date"
              className="form-select date-picker"
              wrapperClassName="date-picker-wrapper"
            />
          </div>

          <div className="form-row">
            <label className="form-label">Time Slot</label>
            <select className="form-select" value={time} onChange={(e) => setTime(e.target.value)}>
              <option value="">Select Time Slot</option>
              {availableTimes.map((option) => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
            {date && game && availableTimes.length === 0 && (
              <span style={{color: '#f87171', fontSize: '0.85rem', marginTop: '4px'}}>No slots available for this date/zone.</span>
            )}
          </div>

          <button className="action-button" onClick={handleBooking}>Add to Cart</button>

          {message && (
            <div className={`message-box ${messageType}`}>
              {message}
            </div>
          )}
        </div>
        </main>
      </div>
    </>
  );
}

export default BookSession;
