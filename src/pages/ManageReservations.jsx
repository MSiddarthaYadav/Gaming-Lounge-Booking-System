import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import "./ManageReservations.css";
import axios from "axios";

function ManageReservations() {
  const [bookings, setBookings] = useState([]);
  const [tournamentRegs, setTournamentRegs] = useState([]);
  const [filterDate, setFilterDate] = useState(null);
  const [bookingToDelete, setBookingToDelete] = useState(null);
  const [tourneyRegToDelete, setTourneyRegToDelete] = useState(null);
  const [foodOrders, setFoodOrders] = useState([]);
  const [activeTab, setActiveTab] = useState('sessions');

  useEffect(() => {
  loadReservations();
}, []);

const loadReservations = async () => {
  try {
    const bookingResponse = await axios.get(
      "http://localhost:8080/bookings"
    );

    setBookings(bookingResponse.data);
    const tournamentResponse = await axios.get(
  "http://localhost:8080/tournaments"
);

console.log("ADMIN TOURNAMENTS:", tournamentResponse.data);

setTournamentRegs(tournamentResponse.data);

   const allFoodOrders = [];

bookingResponse.data.forEach((booking) => {
  if (booking.foodOrders && booking.foodOrders.length > 0) {
    allFoodOrders.push({
      bookingId: booking.id,
      username: booking.username,
      bookingDate: booking.bookingDate,
      bookingTime: booking.bookingTime,
      items: booking.foodOrders,
      totalPrice: booking.foodOrders.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      ),
    });
  }
});
console.log("ADMIN FOOD ORDERS:", allFoodOrders);
setFoodOrders(allFoodOrders);

  } catch (error) {
    console.error(error);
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

  const confirmDeleteBooking = async () => {
    if (!bookingToDelete) return;
    
    if (typeof bookingToDelete === 'object' && bookingToDelete.type === 'groupedFood') {
       for (const item of bookingToDelete.items) {
         if (item.id) {
           try {
             await axios.delete(`http://localhost:8080/food-orders/${item.id}`);
           } catch (error) {
             console.error(`Failed to delete food order ${item.id}`, error);
           }
         }
       }
       setFoodOrders(prev => prev.filter(order => !bookingToDelete.items.some(i => i.id === order.id)));
       setBookingToDelete(null);
       return;
    }

    const booking = bookings.find(b => b.id === bookingToDelete);
    if (!booking) return;

    const isAlreadyCancelled = booking.status?.includes('Cancel');

    if (isAlreadyCancelled || booking.gameName === "Food Order Only") {
      try {
        await axios.delete(`http://localhost:8080/bookings/${bookingToDelete}`);
      } catch(e) { console.error(e); }

      const next = bookings.filter((b) => b.id !== bookingToDelete);
      setBookings(next);
      setBookingToDelete(null);
      return;
    }

    try {
      await axios.put(`http://localhost:8080/bookings/${bookingToDelete}`, {
        ...booking,
        status: 'Cancelled by Admin'
      });
      
      const userNotifs = JSON.parse(localStorage.getItem(`notifications_${booking.username}`)) || [];
      userNotifs.unshift({
        id: Date.now(),
        message: "Sorry! Admin has cancelled the session. Please book other slot.",
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        read: false
      });
      localStorage.setItem(`notifications_${booking.username}`, JSON.stringify(userNotifs));
      window.dispatchEvent(new Event("notificationsUpdated"));
    } catch(e) { console.error(e); }

    const next = bookings.map((b) => b.id === bookingToDelete ? { ...b, status: 'Cancelled by Admin' } : b);
    setBookings(next);
    setBookingToDelete(null);
  };

  const confirmDeleteTourneyReg = async () => {
  if (!tourneyRegToDelete) return;

  const isAlreadyCancelled = tourneyRegToDelete.status?.includes('Cancel');

  if (isAlreadyCancelled) {
    try {
      await axios.delete(
        `http://localhost:8080/tournaments/register/${tourneyRegToDelete.id}`
      );

      setTournamentRegs(prev =>
        prev.filter(reg => reg.id !== tourneyRegToDelete.id)
      );
      setTourneyRegToDelete(null);
    } catch (error) {
      console.error(error);
      alert("Failed to archive registration");
    }
    return;
  }

  try {
    await axios.put(
      `http://localhost:8080/tournaments/register/${tourneyRegToDelete.id}`,
      { ...tourneyRegToDelete, status: 'Cancelled by Admin' }
    );

    const username = tourneyRegToDelete.fullName;
    const userNotifs = JSON.parse(localStorage.getItem(`notifications_${username}`)) || [];
    userNotifs.unshift({
      id: Date.now(),
      message: "Sorry! Admin has cancelled the session. Please book other slot.",
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      read: false
    });
    localStorage.setItem(`notifications_${username}`, JSON.stringify(userNotifs));
    window.dispatchEvent(new Event("notificationsUpdated"));

    setTournamentRegs(prev =>
      prev.map(reg => reg.id === tourneyRegToDelete.id ? { ...reg, status: 'Cancelled by Admin' } : reg)
    );

    setTourneyRegToDelete(null);

  } catch (error) {
    console.error(error);
    alert("Failed to cancel registration");
  }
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

  const filteredBookings = filterDate
    ? bookings.filter((b) => {
        const formattedDate = filterDate.toLocaleDateString("en-US", {
          weekday: "short",
          month: "short",
          day: "numeric",
        });
        return b.bookingDate === formattedDate;
      })
    : bookings.filter((b) => isUpcomingOrToday(b.bookingDate) || b.status?.includes('Cancel'));

  const filteredTourneyRegs = filterDate
    ? tournamentRegs.filter((b) => {
        if (!b.date) return false;
        const m = filterDate.toLocaleDateString("en-US", { month: "short" });
        const d = filterDate.getDate().toString().padStart(2, '0');
        const d2 = filterDate.getDate().toString();
        return b.date === `${m} ${d}` || b.date === `${m} ${d2}` || b.date.includes(`${m} ${d}`) || b.date.includes(`${m} ${d2}`);
      })
    : tournamentRegs.filter((b) => isUpcomingOrToday(b.date) || b.status?.includes('Cancel'));

  const sessionBookings = filteredBookings.filter((b) => b.gameName !== "Food Order Only");
  const foodOnlyOrders = filteredBookings.filter(
    (booking) =>
      booking.gameName === "Food Order Only" &&
      booking.food &&
      booking.food.length > 0
  );

  const filteredFoodOrders = filterDate
    ? foodOrders.filter((order) => {
        const formattedDate = filterDate.toLocaleDateString("en-US", {
          weekday: "short",
          month: "short",
          day: "numeric",
        });
        return order.bookingDate === formattedDate;
      })
    : foodOrders.filter((order) => isUpcomingOrToday(order.bookingDate));

  return (
    <>
      <Navbar toggleSidebar={toggleSidebar} />
      <div className="page-layout">
        <Sidebar isOpen={isSidebarOpen} />
        <main className="manage-reservations-page container admin-panel main-content">
        <section className="admin-card">
          <div className="admin-header-area">
            <div className="header-titles">
              <span className="eyebrow">Admin Hub</span>
              <h2>Upcoming Gaming Sessions</h2>
              <p>View and manage confirmed gaming sessions and tournament registrations. Use the date filter to see specific schedules.</p>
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

          <div className="admin-tabs">
            <button
              className={`admin-tab-btn ${activeTab === 'sessions' ? 'active' : ''}`}
              onClick={() => setActiveTab('sessions')}
            >
              Gaming Sessions
            </button>
            <button
              className={`admin-tab-btn ${activeTab === 'tournaments' ? 'active' : ''}`}
              onClick={() => setActiveTab('tournaments')}
            >
              Tournament Registrations
            </button>
            <button
              className={`admin-tab-btn ${activeTab === 'food' ? 'active' : ''}`}
              onClick={() => setActiveTab('food')}
            >
              Food Orders
            </button>
          </div>

          <div className="tab-content">
            {activeTab === 'sessions' && (
              <div className="tab-section fade-in">
                {sessionBookings.length === 0 ? (
                  <p className="status-card">No reservations found for the selected criteria.</p>
                ) : (
                  <div className="booking-list" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
                    {sessionBookings.map((booking) => {
                      const isCancelled = booking.status?.includes('Cancel');
                      return (
                      <div key={booking.id} className={`booking-card ${isCancelled ? 'cancelled' : 'approved'}`}>
                        <div>
                          <strong>{booking.username}</strong>
                          <p>{booking.gameName}</p>
                          <p>{booking.bookingDate}</p>
<span>{booking.bookingTime}</span>
                          {booking.foodOrders?.length > 0 && (
                            <div className="food-section" style={{ marginTop: '12px' }}>
                              <h4 style={{ margin: '0 0 8px 0', color: '#f8fafc', fontSize: '1rem' }}>Food Ordered</h4>
                              {booking.foodOrders.map((item) => (
                                <div key={item.id} style={{ color: '#cbd5e1', fontSize: '0.9rem', marginBottom: '4px' }}>
                                  {item.itemName} x {item.quantity}
                                </div>
                              ))}
                            </div>
                          )}
                          {(booking.orderTotal || booking.couponUsed) && (
                            <div className="booking-payment-info" style={{ marginTop: '12px', paddingTop: '12px', borderTop: '1px solid rgba(255, 255, 255, 0.08)' }}>
                              {booking.orderTotal && (
                                <p style={{ margin: '0 0 6px 0', fontSize: '0.9rem' }}><strong>💰 Order Total:</strong> <span style={{ color: '#34d399' }}>₹{booking.orderTotal}</span></p>
                              )}
                              {booking.couponUsed && (
                                <p style={{ margin: '0', fontSize: '0.9rem' }}><strong>🎟️ Coupon:</strong> <span style={{ color: '#c084fc', background: 'rgba(168, 85, 247, 0.1)', padding: '2px 8px', borderRadius: '6px', marginLeft: '6px' }}>{booking.couponUsed}</span></p>
                              )}
                            </div>
                          )}
                          {isCancelled && typeof booking.refund !== 'undefined' && (
                            <div className="refund-info">
                              Refund Due: {booking.refund}%
                            </div>
                          )}
                        </div>
                        <div className="row-gap">
                          <button
                            className="secondary delete-btn"
                            onClick={() => setBookingToDelete(booking.id)}
                          >
                            {isCancelled ? 'Archive' : 'Cancel Session'}
                          </button>
                        </div>
                        <div className={`status-tag ${isCancelled ? 'rejected' : 'approved'}`}>
                          {booking.status === 'Cancelled by Admin' ? 'Cancelled by Admin' : (isCancelled ? 'Cancelled by User' : 'Confirmed')}
                        </div>
                      </div>
                    );
                  })}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'tournaments' && (
              <div className="tab-section fade-in">
                {filteredTourneyRegs.length === 0 ? (
                  <p className="status-card">No tournament registrations found for the selected criteria.</p>
                ) : (
                  <div className="booking-list" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
                    {filteredTourneyRegs.map((reg, idx) => {
                      const isCancelled = reg.status?.includes('Cancel');
                      return (
                      <div key={idx} className={`booking-card ${isCancelled ? 'cancelled' : 'approved'}`} style={!isCancelled ? { borderLeft: '4px solid #a855f7' } : {}}>
                        <div>
                        <strong>{reg.fullName}</strong>
                          <p style={{ color: '#a855f7', fontWeight: 'bold', margin: '5px 0' }}>{reg.tournamentName}</p>
                          <p>{reg.date || "No date"}</p>
                          <span>{reg.time}</span>
                          <div className="booking-food" style={{ marginTop: '10px' }}>
                            <strong>Registration Details:</strong>
                            <ul style={{ listStyle: 'none', padding: 0, margin: '5px 0 0 0', fontSize: '0.85rem', color: '#cbd5e1' }}>
                              <li>• Gamer Tag: {reg.gamerTag}</li>
                              <li>• Team: {reg.teamName || '-'}</li>
                              <li>• Phone: {reg.phone}</li>
                            </ul>
                          </div>
                          {(reg.orderTotal || reg.couponUsed) && (
                            <div className="booking-payment-info" style={{ marginTop: '12px', paddingTop: '12px', borderTop: '1px solid rgba(255, 255, 255, 0.08)' }}>
                              {reg.orderTotal && (
                                <p style={{ margin: '0 0 6px 0', fontSize: '0.9rem' }}><strong>💰 Order Total:</strong> <span style={{ color: '#34d399' }}>₹{reg.orderTotal}</span></p>
                              )}
                              {reg.couponUsed && (
                                <p style={{ margin: '0', fontSize: '0.9rem' }}><strong>🎟️ Coupon:</strong> <span style={{ color: '#c084fc', background: 'rgba(168, 85, 247, 0.1)', padding: '2px 8px', borderRadius: '6px', marginLeft: '6px' }}>{reg.couponUsed}</span></p>
                              )}
                            </div>
                          )}
                          {isCancelled && typeof reg.refund !== 'undefined' && (
                            <div className="refund-info">
                              Refund Due: {reg.refund}%
                            </div>
                          )}
                        </div>
                        <div className="row-gap" style={{ marginTop: '15px' }}>
                          <button
                            className="secondary delete-btn"
                            onClick={() => setTourneyRegToDelete(reg)}
                          >
                            {isCancelled ? 'Archive' : 'Cancel Registration'}
                          </button>
                        </div>
                        <div className={`status-tag ${isCancelled ? 'rejected' : 'approved'}`} style={!isCancelled ? { background: 'rgba(168, 85, 247, 0.1)', color: '#a855f7', borderColor: 'rgba(168, 85, 247, 0.3)' } : {}}>{reg.status === 'Cancelled by Admin' ? 'Cancelled by Admin' : (isCancelled ? 'Cancelled by User' : 'Registered')}</div>
                      </div>
                    )})}
                  </div>
                )}
              </div>
            )}
            
            {activeTab === 'food' && (
              <div className="tab-section fade-in">
                {filteredFoodOrders.length === 0 && foodOnlyOrders.length === 0 ? (
                  <p className="status-card">No food orders found.</p>
                ) : (
                  <div className="booking-list" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
                    {foodOnlyOrders.map((order, idx) => (
                      <div key={`foodonly-${order.id || idx}`} className="booking-card pending">
                        <div>
                          <strong>{order.username}</strong>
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
                        </div>
                        <div className="row-gap" style={{ marginTop: '15px' }}>
                          <button className="secondary delete-btn" onClick={() => setBookingToDelete(order.id)}>Archive</button>
                        </div>
                        <div className="status-tag pending">{order.status || "Pending"}</div>
                      </div>
                    ))}
                    {filteredFoodOrders.map((order, idx) => (
  <div key={idx} className="booking-card approved">
    <div>
      <strong>{order.username}</strong>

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
    </div>

    <div className="status-tag approved">
      Approved
    </div>
  </div>
))}
                  </div>
                )}
              </div>
            )}
          </div>
        </section>
      </main>
      </div>

      {bookingToDelete && (
        <div className="modal-overlay">
          <div className="confirm-dialog">
            <h3>{typeof bookingToDelete === 'object' || (bookings.find(b => b.id === bookingToDelete)?.gameName === "Food Order Only") ? "Archive Food Order" : (bookings.find(b => b.id === bookingToDelete)?.status?.includes('Cancel') ? "Archive Session" : "Confirm Cancellation")}</h3>
            <p>{typeof bookingToDelete === 'object' || (bookings.find(b => b.id === bookingToDelete)?.gameName === "Food Order Only") ? "Are you sure you want to archive this food order?" : (bookings.find(b => b.id === bookingToDelete)?.status?.includes('Cancel') ? "Are you sure you want to archive this cancelled session?" : "Are you sure you want to cancel this gaming session?")}</p>
            <div className="modal-actions">
              <button className="cancel-btn" onClick={() => setBookingToDelete(null)}>Keep</button>
              <button className="delete-btn" onClick={confirmDeleteBooking}>
                {typeof bookingToDelete === 'object' || (bookings.find(b => b.id === bookingToDelete)?.gameName === "Food Order Only") ? 'Archive Order' : (bookings.find(b => b.id === bookingToDelete)?.status?.includes('Cancel') ? "Archive Session" : 'Cancel Session')}
              </button>
            </div>
          </div>
        </div>
      )}

      {tourneyRegToDelete && (
        <div className="modal-overlay">
          <div className="confirm-dialog">
            <h3>{tourneyRegToDelete.status?.includes('Cancel') ? 'Archive Registration' : 'Confirm Cancellation'}</h3>
            <p>{tourneyRegToDelete.status?.includes('Cancel') ? 'Are you sure you want to archive this cancelled registration?' : 'Are you sure you want to cancel this tournament registration?'}</p>
            <div className="modal-actions">
              <button className="cancel-btn" onClick={() => setTourneyRegToDelete(null)}>Keep</button>
              <button className="delete-btn" onClick={confirmDeleteTourneyReg}>{tourneyRegToDelete.status?.includes('Cancel') ? 'Archive' : 'Cancel Registration'}</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default ManageReservations;
