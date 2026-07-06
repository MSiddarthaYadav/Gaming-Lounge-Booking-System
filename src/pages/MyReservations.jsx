import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import "./MyReservations.css";
import axios from "axios";

function MyReservations() {
  const [bookings, setBookings] = useState([]);
  const [foodOrders, setFoodOrders] = useState([]);
  const [tournamentRegs, setTournamentRegs] = useState([]);
  const [filterDate, setFilterDate] = useState(null);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [bookingTypeToCancel, setBookingTypeToCancel] = useState(null);
  const [activeTab, setActiveTab] = useState('sessions');
useEffect(() => {
  const user = JSON.parse(localStorage.getItem("user"));

  console.log("LOGGED USER:");
  console.log(user);

  loadBookings();
}, []);

const loadBookings = async () => {
  try {
    const user = JSON.parse(localStorage.getItem("user"));
    const response = await axios.get(
  "http://localhost:8080/bookings"
);

console.log("BOOKINGS FROM BACKEND:", response.data);
response.data.forEach((b) => {
  console.log("BOOKING", b.id, b.foodOrders);
});

    const userBookings = response.data.filter(
      (booking) => booking.username === user.username
    );

   setBookings(userBookings);

// Build food orders from bookings
const allFoodOrders = [];

userBookings.forEach((booking) => {
  if (booking.foodOrders && booking.foodOrders.length > 0) {
    allFoodOrders.push({
      bookingId: booking.id,
      username: booking.username,
      bookingDate: booking.bookingDate,
      bookingTime: booking.bookingTime,
      items: booking.foodOrders,
      status: booking.status,
      totalPrice: booking.foodOrders.reduce(
        (sum, item) => sum + (item.price * item.quantity),
        0
      ),
    });
  }
});

setFoodOrders(allFoodOrders);
const tournamentResponse = await axios.get(
  "http://localhost:8080/tournaments"
);
console.log("ALL TOURNAMENT REGS");
console.log(tournamentResponse.data);

console.log("USER EMAIL");
console.log(user.email);

// Filter to include only registrations belonging to the current user
const userTournamentRegs = tournamentResponse.data.filter(
  (reg) => reg.email === user.email
);
console.log("USER TOURNAMENT REGS:", userTournamentRegs);

setTournamentRegs(userTournamentRegs);

  } catch (error) {
    console.error("Error loading bookings", error);
  }
};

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

  const isUpcomingOrToday = (dateStr) => {
    if (!dateStr || dateStr === "No date selected" || dateStr === "No date") return true;
    const currentYear = new Date().getFullYear();
    const parsedDate = new Date(`${dateStr} ${currentYear}`);
    if (isNaN(parsedDate.getTime())) return true;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return parsedDate >= today;
  };

  const handleCancelClick = (booking, type) => {
    setSelectedBooking(booking);
    setBookingTypeToCancel(type);
    setIsModalOpen(true);
  };

const handleConfirmCancellation = async () => {
  if (!selectedBooking) return;

  const refundPercentage = getRefundPercentage(selectedBooking);
  const user = JSON.parse(localStorage.getItem("user"));

  try {
    if (bookingTypeToCancel === "booking") {
      try {
        await axios.delete(`http://localhost:8080/bookings/${selectedBooking.id}`);
      } catch (e) {
        console.error(e);
      }

      setBookings(prev =>
        prev.filter(b => b.id !== selectedBooking.id)
      );
    } else if (bookingTypeToCancel === "tournament") {
      try {
        await axios.delete(
          `http://localhost:8080/tournaments/register/${selectedBooking.id}`
        );
      } catch (error) {
        console.error("Failed to cancel tournament registration", error);
      }

      setTournamentRegs(prev =>
        prev.filter(reg => reg.id !== selectedBooking.id)
      );
    } else if (bookingTypeToCancel === "food") {
      for (const item of selectedBooking.items || []) {
        if (item.id) {
          try {
            await axios.delete(`http://localhost:8080/food-orders/${item.id}`);
          } catch (e) {
            console.error(`Failed to delete food order ${item.id}`, e);
          }
        }
      }

      setFoodOrders(prev =>
        prev.filter(order =>
          order.bookingId !== selectedBooking.bookingId
        )
      );
    }

    // Admin Notification
    const adminNotifs = JSON.parse(localStorage.getItem("admin_notifications")) || [];
    const itemName =
  bookingTypeToCancel === "food"
    ? "a food order"
    : `a registration for ${
        selectedBooking.tournamentName ||
        selectedBooking.gameName ||
        selectedBooking.name
      }`;
          const message = `${user.username} cancelled ${itemName}. A ${refundPercentage}% refund is due.`;
    adminNotifs.unshift({
      id: Date.now(),
      message: message,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      read: false,
      type: 'cancellation'
    });
    localStorage.setItem("admin_notifications", JSON.stringify(adminNotifs));
    window.dispatchEvent(new Event("notificationsUpdated"));

    setIsModalOpen(false);
    setSelectedBooking(null);
    setBookingTypeToCancel(null);
  } catch (error) {
    console.error(error);
  }
};
  const getRefundPercentage = (booking) => {
      if (!booking || !booking.bookingDate) return 0;
    
const parsedDate = new Date(
  `${booking.bookingDate} ${booking.bookingTime || "12:00 AM"}`
);
    
    if (isNaN(parsedDate.getTime())) return 0;

    const hoursUntil = (parsedDate - new Date()) / (1000 * 60 * 60);

    if (hoursUntil >= 24) return 90;
    if (hoursUntil >= 6) return 50;
    return 0;
  };

 const filteredBookings = filterDate
  ? bookings.filter((b) => {
      const formattedDate =
        filterDate.toLocaleDateString(
          "en-US",
          {
            weekday: "short",
            month: "short",
            day: "numeric",
          }
        );

      return b.bookingDate === formattedDate;
    })
  : bookings;
  const filteredTourneyRegs = tournamentRegs;

  const sessionBookings = filteredBookings.filter((b) => b.gameName !== "Food Order Only");
  const foodOnlyOrders = bookings.filter(
    (booking) =>
      booking.gameName === "Food Order Only" &&
      booking.food &&
      booking.food.length > 0
  );

  return (
    <>
      <Navbar toggleSidebar={toggleSidebar} />
      <div className="page-layout">
        <Sidebar isOpen={isSidebarOpen} />
        <main className="reservations-page container main-content">
        <div className="reserve-card reservations-card">
          <div className="reservations-header-area">
            <div className="header-titles">
              <span className="eyebrow">Your Reservations</span>
              <h2>Upcoming gaming sessions</h2>
              <p>Track your current bookings and get ready for your lounge experience.</p>
            </div>
            
            <div className="filter-container">
              <label className="filter-label">Filter by Date</label>
              <DatePicker
                selected={filterDate}
                onChange={(date) => setFilterDate(date)}
                isClearable
                placeholderText="Show All Dates"
                dateFormat="EEE, MMM dd"
                className="date-picker"
                wrapperClassName="date-picker-wrapper"
              />
            </div>
          </div>
<div className="reservations-tabs">
  <button
    className={`res-tab-btn ${activeTab === 'sessions' ? 'active' : ''}`}
    onClick={() => setActiveTab('sessions')}
  >
    Gaming Sessions
  </button>

  <button
    className={`res-tab-btn ${activeTab === 'tournaments' ? 'active' : ''}`}
    onClick={() => setActiveTab('tournaments')}
  >
    Tournament Registrations
  </button>

  <button
    className={`res-tab-btn ${activeTab === 'food' ? 'active' : ''}`}
    onClick={() => setActiveTab('food')}
  >
    Food Orders
  </button>
</div>

          <div className="tab-content">
            {activeTab === 'sessions' && (
              <div className="tab-section fade-in">
                {sessionBookings.length === 0 ? (
                  <div className="status-card">
                    <p>No gaming sessions found for the selected criteria.</p>
                    <p>Book a session to lock in your next game time.</p>
                  </div>
                ) : (
                  <div className="bookings-grid">
                    {sessionBookings.map((booking) => (
                     <div
  key={booking.id}
  className={`booking-card ${
    booking.status === "Cancelled by Admin"
      ? "admin-cancelled"
      : ""
  }`}
>
                        <div>
                          <h3>{booking.gameName}</h3>
                          <p>{booking.bookingDate || "No date selected"}</p>
                          <p>{booking.bookingTime}</p>
                          <span className="booking-username">{booking.username}</span>
                          <div className={`status-tag ${booking.status?.toLowerCase().includes('cancel') ? 'rejected' : booking.status?.toLowerCase()}`}>
                            {booking.status || "Pending"}
                          </div>
                          {booking.status === "Rejected" && (
                            <p className="status-note">
                              This request was declined. Please pick another time slot or game zone.
                            </p>
                          )}
                          {booking.status === "Cancelled by Admin" && (
                            <p className="status-note" style={{ color: '#f87171' }}>
                              Sorry! Admin has cancelled the session. Please book other slot.
                            </p>
                          )}
                          {booking.status === "Approved" && (
                            <p className="status-note success-note">
                              Your session is confirmed and ready for the lounge.
                            </p>
                          )}

                         {booking.foodOrders?.length > 0 && (
  <div className="food-section" style={{ marginTop: "12px" }}>
    <h4
      style={{
        margin: "0 0 8px 0",
        color: "#f8fafc",
        fontSize: "1rem",
      }}
    >
      Food Ordered
    </h4>

    {booking.foodOrders.map((item) => (
      <div
        key={item.id}
        style={{
          color: "#cbd5e1",
          fontSize: "0.9rem",
          marginBottom: "4px",
        }}
      >
        {item.itemName} x {item.quantity}
      </div>
    ))}
  </div>
)}

                          {booking.status !== "Cancelled" && booking.status !== "Cancelled by User" && booking.status !== "Cancelled by Admin" && booking.status !== "Rejected" && (
                            <div className="booking-actions">
                              <button 
                                  className="cancel-booking-btn" 
                                  onClick={() => handleCancelClick(booking, 'booking')}
                              >
                                  Cancel Registration
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'tournaments' && (
              <div className="tab-section fade-in">
                {filteredTourneyRegs.length === 0 ? (
                  <div className="status-card">
                    <p>No tournament registrations found for the selected criteria.</p>
                    <p>Check out the Tournaments page to join upcoming events.</p>
                  </div>
                ) : (
                  <div className="bookings-grid">
                    {filteredTourneyRegs.map((reg, idx) => (
                      <div key={idx} className="booking-card" style={{ borderLeft: '4px solid #a855f7' }}>
                        <div>
                      <h3 style={{ color: '#a855f7' }}>
  {reg.tournamentName}
</h3>

<p>
  Registered On:
  {new Date(reg.registeredAt).toLocaleDateString()}
</p>
                          <span className="booking-username">{reg.fullName}</span>
                          <div className={`status-tag ${reg.status?.toLowerCase().includes('cancel') ? 'rejected' : 'approved'}`} style={reg.status?.includes('Cancel') ? {} : { background: 'rgba(168, 85, 247, 0.1)', color: '#a855f7', borderColor: 'rgba(168, 85, 247, 0.3)' }}>
                            {reg.status || "Registered"}
                          </div>
                          {reg.status === "Cancelled by Admin" && (
                            <p className="status-note" style={{ fontSize: '0.85rem', color: '#f87171', marginTop: '8px' }}>
                              Sorry! Admin has cancelled the session. Please book other slot.
                            </p>
                          )}
                          <div className="booking-food" style={{ marginTop: '10px' }}>
                            <strong>Registration Details:</strong>
                            <ul style={{ listStyle: 'none', padding: 0, margin: '5px 0 0 0', fontSize: '0.85rem', color: '#cbd5e1' }}>
                              <li>• Gamer Tag: {reg.gamerTag}</li>
                              <li>• Team: {reg.teamName || '-'}</li>
                       <li>• Players: {reg.playersCount || 1}</li>
                            </ul>
                          </div>

                          {reg.status !== "Cancelled" && reg.status !== "Cancelled by User" && reg.status !== "Cancelled by Admin" && (
                            <div className="booking-actions">
                              <button 
                                  className="cancel-booking-btn" 
                                  onClick={() => handleCancelClick(reg, 'tournament')}
                              >
                                  Cancel Registration
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
            {activeTab === 'food' && (
  <div className="tab-section fade-in">
    {foodOrders.length === 0 && foodOnlyOrders.length === 0 ? (
      <div className="status-card">
        <p>No food orders found.</p>
      </div>
    ) : (
      <div className="bookings-grid">
        {foodOnlyOrders.map((order, idx) => (
          <div key={`foodonly-${order.id || idx}`} className="booking-card">
            <div>
              <h3>{order.username}</h3>
              <div style={{ marginTop: '12px' }}>
                {order.food.map((item, i) => (
                  <div key={i} style={{ color: '#cbd5e1', fontSize: '0.9rem', marginBottom: '4px' }}>
                    {item.name} x {item.quantity}
                  </div>
                ))}
              </div>
              <div style={{ marginTop: '12px', fontSize: '0.85rem', color: '#94a3b8' }}>
                Order Date & Time:<br/>
                <span style={{ color: '#e2e8f0', fontSize: '0.95rem' }}>{order.bookingDate || order.date || new Date().toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })}{order.bookingTime || order.time ? ` @ ${order.bookingTime || order.time}` : ''}</span>
              </div>
              <div className={`status-tag ${order.status?.toLowerCase().includes('cancel') ? 'rejected' : (order.status?.toLowerCase() || 'pending')}`}>
                {order.status || "Pending"}
              </div>
              {order.status === "Cancelled by Admin" && (
                <p className="status-note" style={{ fontSize: '0.85rem', color: '#f87171', marginTop: '8px' }}>
                  Sorry! Admin has cancelled the order.
                </p>
              )}
              {order.status !== "Cancelled" && order.status !== "Cancelled by Admin" && order.status !== "Cancelled by User" && order.status !== "Rejected" && (
                <div className="booking-actions">
                  <button 
                      className="cancel-booking-btn" 
                      onClick={() => handleCancelClick(order, 'booking')}
                  >
                      Cancel Order
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
    {foodOrders.map((order, idx) => (
  <div key={idx} className="booking-card">
    <div>
      <h3>{order.username}</h3>

      <div style={{ marginTop: "12px" }}>
        {order.items.map((item) => (
          <div
            key={item.id}
            style={{
              color: "#cbd5e1",
              fontSize: "0.9rem",
              marginBottom: "4px",
            }}
          >
            {item.itemName} x {item.quantity}
          </div>
        ))}
      </div>

      <div
        style={{
          marginTop: "12px",
          fontSize: "0.85rem",
          color: "#94a3b8",
        }}
      >
        Date & Time:
        <span style={{ color: "#e2e8f0" }}>
          {" "}
          {order.bookingDate} @ {order.bookingTime}
        </span>
      </div>

      <div
        style={{
          marginTop: "4px",
          fontSize: "0.85rem",
          color: "#94a3b8",
        }}
      >
        Total Price:
        <span style={{ color: "#34d399" }}>
          {" "}
          ₹{order.totalPrice.toFixed(2)}
        </span>
      </div>

      <div className={`status-tag ${order.status?.includes('Cancel') ? 'rejected' : 'approved'}`}>{order.status || "Approved"}</div>

      {order.status === "Cancelled by Admin" && (
        <p className="status-note" style={{ fontSize: '0.85rem', color: '#f87171', marginTop: '8px' }}>
          Sorry! Admin has cancelled the order.
        </p>
      )}

      {order.status !== "Cancelled" && order.status !== "Cancelled by Admin" && order.status !== "Cancelled by User" && order.status !== "Rejected" && (
      <div className="booking-actions">
        <button
          className="cancel-booking-btn"
          onClick={() => handleCancelClick(order, "food")}
        >
          Cancel Order
        </button>
      </div>
      )}
    </div>
  </div>
))}
      </div>
    )}
  </div>
)}
          </div>
        </div>
        </main>
      </div>

      {isModalOpen && selectedBooking && (
        <div className="modal-overlay">
          <div className="confirm-dialog">
            <h3>{bookingTypeToCancel === 'food' || selectedBooking.gameName === "Food Order Only" ? "Cancel Food Order?" : "Cancel Registration?"}</h3>
            <p>
              You are about to cancel {bookingTypeToCancel === 'food' || selectedBooking.gameName === "Food Order Only" ? "your food order" : <>your registration for <strong>{selectedBooking.gameName || selectedBooking.name}</strong></>}.
Please review the refund policy before proceeding.
            </p>
            {bookingTypeToCancel !== 'food' && selectedBooking.gameName !== "Food Order Only" && (
              <>
                <p style={{ color: '#38bdf8', fontWeight: 'bold', marginBottom: '16px' }}>
                  Estimated Refund: {getRefundPercentage(selectedBooking)}%
                </p>
                <ul className="refund-terms">
                  <li>Cancel more than 24 hours before: <strong>90% refund</strong>.</li>
                  <li>Cancel 6-24 hours before: <strong>50% refund</strong>.</li>
                  <li>Cancel less than 6 hours before: <strong>No refund</strong>.</li>
                </ul>
              </>
            )}
            <div className="modal-actions">
              <button className="modal-btn cancel" onClick={() => setIsModalOpen(false)}>
                Keep {bookingTypeToCancel === 'food' || selectedBooking.gameName === "Food Order Only" ? 'Order' : 'Registration'}
              </button>
              <button className="modal-btn confirm-danger" onClick={handleConfirmCancellation}>
                Confirm Cancellation
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default MyReservations;
