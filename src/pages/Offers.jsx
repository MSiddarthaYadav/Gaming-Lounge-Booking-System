import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { useCart } from "../components/CartContext.jsx";
import "./Offers.css";
import axios from "axios";

const DEFAULT_OFFERS = [
  { id: 1, type: "coupon", title: "10% OFF Gaming", description: "Valid on all gaming sessions.", couponCode: "GAME10", discount: 10, minOrder: 0, expiryDate: "2026-12-31", image: "", enabled: true },
  { id: 2, type: "coupon", title: "20% OFF Food", description: "Delicious food & snacks discount.", couponCode: "FOOD20", discount: 20, minOrder: 0, expiryDate: "2026-12-31", image: "", enabled: true },
  { id: 3, type: "birthday", title: "Special Birthday Discount", description: "50% OFF on your special day.", couponCode: "BDAY50", discount: 50, minOrder: 0, expiryDate: "2099-12-31", image: "", enabled: true },
  { id: 4, type: "coupon", title: "Night Gaming Discount", description: "15% OFF night gaming (After 10 PM).", couponCode: "NIGHT15", discount: 15, minOrder: 0, expiryDate: "2026-12-31", image: "", enabled: true },
  { id: 5, type: "combo", title: "PS5 + Burger Combo", description: "Save on this combo", couponCode: "", discount: 0, minOrder: 0, expiryDate: "2026-12-31", image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=600&q=80", enabled: true, comboPrice: 499, oldPrice: 548 },
  { id: 6, type: "combo", title: "VR + Soft Drink Combo", description: "Save on this combo", couponCode: "", discount: 0, minOrder: 0, expiryDate: "2026-12-31", image: "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?auto=format&fit=crop&w=600&q=80", enabled: true, comboPrice: 599, oldPrice: 648 },
  { id: 7, type: "combo", title: "Tourney + Pizza Combo", description: "Save on this combo", couponCode: "", discount: 0, minOrder: 0, expiryDate: "2026-12-31", image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=600&q=80", enabled: true, comboPrice: 499, oldPrice: 598 },
  { id: 8, type: "combo", title: "Racing + Energy Drink", description: "Save on this combo", couponCode: "", discount: 0, minOrder: 0, expiryDate: "2026-12-31", image: "https://images.unsplash.com/photo-1614200187524-dc4b892acf16?auto=format&fit=crop&w=600&q=80", enabled: true, comboPrice: 499, oldPrice: 598 },
  { id: 9, type: "coupon", title: "Weekend Gaming Rush", description: "Get unlimited arcade access and PC gaming for 4 hours at a massive discount!", couponCode: "WEEKEND45", discount: 35, minOrder: 0, expiryDate: "2026-12-31", image: "", enabled: true }
];

function Offers() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(() => {
    return localStorage.getItem("sidebarOpen") === "true";
  });
  const [timeLeft, setTimeLeft] = useState(86400); // 24 hours countdown
  const [copiedCode, setCopiedCode] = useState("");
  const [offers, setOffers] = useState([]);
  const { cartItems, addToCart } = useCart();
  const [eventModal, setEventModal] = useState(null);

  useEffect(() => {
  axios
  .get("http://localhost:8080/offers")
  .then((response) => {
    setOffers(response.data);
  })
  .catch((error) => {
    console.error("Error fetching offers:", error);
  });

    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const user = JSON.parse(localStorage.getItem("user")) || {};

  const isBirthday = () => {
    if (!user.dob) return false;
    const today = new Date();
    const dobDate = new Date(user.dob);
    return today.getMonth() === dobDate.getMonth() && today.getDate() === dobDate.getDate();
  };

  const toggleSidebar = () => {
    setIsSidebarOpen((prev) => {
      const newState = !prev;
      localStorage.setItem("sidebarOpen", String(newState));
      return newState;
    });
  };

  const formatTime = (seconds) => {
    const h = Math.floor(seconds / 3600).toString().padStart(2, '0');
    const m = Math.floor((seconds % 3600) / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${h}h ${m}m ${s}s`;
  };

  const copyToClipboard = (code) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(""), 2000);
  };

  const handleAddToCart = (combo) => {
    addToCart({
      id: combo.id,
      type: 'Combo',
      name: combo.title,
      price: combo.comboPrice,
      quantity: 1,
    });
  };

  const activeCoupons = offers.filter(o => o.enabled && o.type === "coupon");
  const activeCombos = offers.filter(o => o.enabled && o.type === "combo");
  const bdayOffer = offers.find(o => o.type === "birthday");

  const isExpiringSoon = (dateString) => {
    if (!dateString) return false;
    const exp = new Date(dateString);
    const diff = (exp - new Date()) / (1000 * 60 * 60 * 24);
    return diff > 0 && diff <= 5;
  };

  return (
    <>
      <Navbar toggleSidebar={toggleSidebar} />
      <div className="page-layout">
        <Sidebar isOpen={isSidebarOpen} />
        <main className="offers-page container main-content">
          <div className="ambient-bg" aria-hidden="true">
            <div className="ambient-glow"></div>
            <div className="ambient-glow glow-2"></div>
          </div>

          <header className="offers-header">
            <span className="eyebrow">Exclusive Deals</span>
            <h1>Unlock Premium Offers</h1>
            <p>Grab these limited-time deals and elevate your gaming experience.</p>
          </header>

          {/* Limited Time Offers */}
          <section className="offers-section fade-in delay-1">
            <div className="section-title-wrap">
              <h2>⏰ Limited Time Deals</h2>
              <div className="timer-badge">Ends in: {formatTime(timeLeft)}</div>
            </div>
            <div className="limited-time-banner glass-card neon-border-cyan">
              <div className="banner-content">
                <span className="badge hot-badge">HOT</span>
                <h3>Weekend Gaming Rush</h3>
                <p>Get unlimited arcade access and PC gaming for 4 hours at a massive discount!</p>
                <div className="price-tag">Only ₹1999 <span>(was ₹2999)</span></div>
                <button className="glow-btn cyan-btn" onClick={() => copyToClipboard("WEEKEND45")}>
                  {copiedCode === 'WEEKEND45' ? 'Copied!' : 'Copy Code & Claim'}
                </button>
              </div>
            </div>
          </section>

          {/* Coupon Codes */}
          <section className="offers-section fade-in delay-2">
            <h2>🏷️ Active Coupon Codes</h2>
            <div className="coupons-grid">
              {activeCoupons.map((coupon) => (
                <div key={coupon.id} className="coupon-card glass-card">
                  {isExpiringSoon(coupon.expiryDate) && <span className="expiring-badge">Expiring Soon!</span>}
                  <div className="coupon-details">
                    <h3 className="text-cyan">{coupon.title}</h3>
                    <p>{coupon.description}</p>
                  </div>
                  <div className="coupon-action">
                    <div className="code-display">{coupon.couponCode}</div>
                    <button 
                      className={`copy-btn ${copiedCode === coupon.couponCode ? 'copied' : ''}`}
                      onClick={() => copyToClipboard(coupon.couponCode)}
                    >
                      {copiedCode === coupon.couponCode ? "Copied!" : "Copy Code"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Combo Offers */}
          <section className="offers-section fade-in delay-3">
            <h2>🎮 Premium Combos</h2>
            <div className="combos-grid">
              {activeCombos.map((combo) => {
                const inCart = cartItems.some(i => i.id === combo.id && i.type === 'Combo');
                return (
                  <div key={combo.id} className="combo-card glass-card neon-border-purple">
                    <div className="combo-img-wrap">
                      <img src={combo.image} alt={combo.title} />
                      <span className="badge new-badge">NEW</span>
                    </div>
                    <div className="combo-info">
                      <h3>{combo.title}</h3>
                      <div className="combo-price">
                        <span className="current">₹{combo.comboPrice}</span>
                        <span className="old">₹{combo.oldPrice}</span>
                      </div>
                      <button 
                        className={`glow-btn purple-btn ${inCart ? 'added' : ''}`} 
                        onClick={() => handleAddToCart(combo)}
                        disabled={inCart}
                      >{inCart ? 'Added ✓' : 'Add to Cart'}</button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Birthday Offers */}
          {bdayOffer && bdayOffer.enabled && (
          <section className="offers-section fade-in delay-4">
            <h2>🎂 Birthday Specials</h2>
            <div className="bday-banner glass-card neon-border-orange">
              <div className="bday-content">
                <h3>{isBirthday() ? "Birthday Offer Available 🎉" : "Level up your Birthday Party!"}</h3>
                <p>{isBirthday() ? "Happy Birthday! Claim your special discount today." : bdayOffer.description}</p>
                <ul className="bday-perks">
                  <li>🎁 Free Soft Drink</li>
                  <li>🎁 {bdayOffer.discount}% OFF all Gaming Sessions</li>
                  <li>🎁 Free Tournament Entry Pass</li>
                  <li>🎁 Private Party Room Access</li>
                </ul>
                <button 
                  className={`glow-btn ${isBirthday() ? 'orange-btn' : 'disabled-btn'}`}
                  disabled={!isBirthday()}
                  onClick={() => copyToClipboard(bdayOffer.couponCode)}
                >
                  {isBirthday() ? (copiedCode === bdayOffer.couponCode ? 'Copied!' : 'Copy Birthday Code') : "Available on your birthday only"}
                </button>
              </div>
              <div className="bday-graphics">
                 <span className="bday-emoji">🎉</span>
              </div>
            </div>
          </section>
          )}

          {/* Festival / Weekend */}
          <section className="offers-section fade-in delay-5">
            <h2>🎉 Festival & Events</h2>
            <div className="events-grid">
              <div className="event-card glass-card" style={{ backgroundImage: "linear-gradient(rgba(15, 23, 42, 0.8), rgba(15, 23, 42, 0.95)), url('https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=800&q=80')" }}>
                <span className="badge limited-badge">LIMITED</span>
                <h3>Summer Tournament Pass</h3>
                <p>Gain entry to all summer competitive events.</p>
                <button className="event-link" onClick={() => setEventModal('summer')}>View Details &rarr;</button>
              </div>
              <div className="event-card glass-card" style={{ backgroundImage: "linear-gradient(rgba(15, 23, 42, 0.8), rgba(15, 23, 42, 0.95)), url('https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=800&q=80')" }}>
                <span className="badge new-badge">STUDENT</span>
                <h3>Student Discount Offer</h3>
                <p>Show your ID and get 15% off food and games.</p>
                <button className="event-link" onClick={() => setEventModal('student')}>View Details &rarr;</button>
              </div>
            </div>
          </section>

        </main>
      </div>

      {eventModal && (
        <div className="modal-overlay">
          <div className="modal-content glass-modal">
            <h2>{eventModal === 'summer' ? 'Summer Tournament Pass' : 'Student Discount Offer'}</h2>
            <div style={{ marginTop: '15px', color: '#cbd5e1', lineHeight: '1.6' }}>
              {eventModal === 'summer' ? (
                <p>Includes full access to all summer competitive events, a dedicated VIP practice area, and exclusive GameSphere merch! Regular price ₹2500. See the front desk to upgrade your account.</p>
              ) : (
                <p>Show your valid Student ID at the counter to get a permanent 15% discount applied to your account. Valid for all food, drinks, and regular gaming sessions!</p>
              )}
            </div>
            <div className="modal-actions" style={{ marginTop: '25px' }}>
              <button type="button" className="cancel-btn" onClick={() => setEventModal(null)}>Close</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Offers;