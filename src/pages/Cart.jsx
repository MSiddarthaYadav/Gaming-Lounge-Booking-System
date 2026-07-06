import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { useCart } from "../components/CartContext.jsx";
import "./Cart.css";
import axios from "axios";

const DEFAULT_OFFERS = [
  { id: 1, type: "coupon", title: "10% OFF Gaming", couponCode: "GAME10", discount: 10, minOrder: 0, expiryDate: "2026-12-31", enabled: true },
  { id: 2, type: "coupon", title: "20% OFF Food", couponCode: "FOOD20", discount: 20, minOrder: 0, expiryDate: "2026-12-31", enabled: true },
  { id: 3, type: "birthday", title: "Birthday Discount", couponCode: "BDAY50", discount: 50, minOrder: 0, expiryDate: "2099-12-31", enabled: true },
  { id: 4, type: "coupon", title: "Night Gaming Discount", couponCode: "NIGHT15", discount: 15, minOrder: 0, expiryDate: "2026-12-31", enabled: true },
  { id: 9, type: "coupon", title: "Weekend Gaming Rush", couponCode: "WEEKEND45", discount: 35, minOrder: 0, expiryDate: "2026-12-31", enabled: true }
];

function Cart() {
  const { cartItems, removeFromCart, updateQuantity, clearCart } = useCart();
  const [checkoutState, setCheckoutState] = useState("idle");
  const [invoiceTotal, setInvoiceTotal] = useState(0);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("upi");
  const [upiId, setUpiId] = useState("");
  const [paymentError, setPaymentError] = useState("");
  const [couponInput, setCouponInput] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponMsg, setCouponMsg] = useState(null);
  const [showConfetti, setShowConfetti] = useState(false);

  const [isSidebarOpen, setIsSidebarOpen] = useState(() => {
    return localStorage.getItem("sidebarOpen") === "true";
  });

  const user = JSON.parse(localStorage.getItem("user")) || {};

  const isBirthday = () => {
    if (!user.dob) return false;
    const today = new Date();
    const dobDate = new Date(user.dob);
    return today.getMonth() === dobDate.getMonth() && today.getDate() === dobDate.getDate();
  };

  const isWeekend = () => {
    const day = new Date().getDay();
    return day === 0 || day === 6; // 0 = Sunday, 6 = Saturday
  };

  const toggleSidebar = () => {
    setIsSidebarOpen((prev) => {
      const newState = !prev;
      localStorage.setItem("sidebarOpen", String(newState));
      return newState;
    });
  };

  const hasCombo = cartItems.some(item => item.type === 'Combo');

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  
  let discountAmt = 0;
  if (appliedCoupon) {
    if (appliedCoupon.couponCode === "FOOD20") {
      const foodTotal = cartItems.filter(i => i.type === "Food").reduce((sum, item) => sum + (item.price * item.quantity), 0);
      discountAmt = foodTotal * (appliedCoupon.discount / 100);
    } else {
      discountAmt = subtotal * (appliedCoupon.discount / 100);
    }
  }

  const finalSubtotal = subtotal - discountAmt;
  const tax = finalSubtotal * 0.08;
  const total = finalSubtotal + tax;

  const getOffers = () => {
    const stored = JSON.parse(localStorage.getItem("admin_offers"));
    let offersList = stored && stored.length > 0 ? stored : DEFAULT_OFFERS;
    if (!offersList.some(o => o.couponCode === "WEEKEND45")) {
       offersList.push({ id: 9, type: "coupon", title: "Weekend Gaming Rush", couponCode: "WEEKEND45", discount: 35, minOrder: 0, expiryDate: "2026-12-31", enabled: true });
    }
    return offersList;
  };

  const suggestBestCoupon = () => {
    if (hasCombo) return null;
    const offers = getOffers().filter(o => o.enabled && o.couponCode);
    let best = null;
    let maxDiscount = 0;

    offers.forEach(o => {
      if (subtotal >= (o.minOrder || 0)) {
        if (o.couponCode === "BDAY50" && !isBirthday()) return;
        if (o.couponCode === "WEEKEND45" && !isWeekend()) return;
        let disc = 0;
        if (o.couponCode === "FOOD20") {
          const foodTotal = cartItems.filter(i => i.type === "Food").reduce((sum, item) => sum + (item.price * item.quantity), 0);
          disc = foodTotal * (o.discount / 100);
        } else {
          disc = subtotal * (o.discount / 100);
        }
        if (disc > maxDiscount && disc > 0) {
          maxDiscount = disc;
          best = o;
        }
      }
    });
    return best;
  };

  const handleApplyCoupon = (codeToApply = couponInput) => {
    const code = codeToApply.trim().toUpperCase();
    if (!code) return;
    
    if (hasCombo) {
      setCouponMsg({ type: "error", text: "Coupons cannot be used with combo offers." });
      return;
    }
    
    const offer = getOffers().find(o => o.couponCode === code && o.enabled);
    if (!offer) {
      setCouponMsg({ type: "error", text: "Invalid Coupon Code" });
      return;
    }
    if (subtotal < (offer.minOrder || 0)) {
      setCouponMsg({ type: "error", text: `Minimum order is ₹${offer.minOrder}` });
      return;
    }
    if (offer.couponCode === "BDAY50" && !isBirthday()) {
      setCouponMsg({ type: "error", text: "Available on your birthday only" });
      return;
    }
    if (offer.couponCode === "WEEKEND45" && !isWeekend()) {
      setCouponMsg({ type: "error", text: "Available on weekends only" });
      return;
    }
    if (offer.couponCode === "FOOD20") {
      const foodItems = cartItems.filter(i => i.type === "Food");
      if (foodItems.length === 0) {
        setCouponMsg({ type: "error", text: "Valid on Food items only" });
        return;
      }
    }

    setAppliedCoupon(offer);
    setCouponMsg({ type: "success", text: "Coupon Applied Successfully 🎉" });
    setCouponInput("");
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 2000);
  };

  const handleRemoveCoupon = () => {
    setAppliedCoupon(null);
    setCouponMsg(null);
  };

  const handleCheckout = () => {
    setCheckoutState("processing");
    setInvoiceTotal(total);
    setTimeout(async () => {
      const user = JSON.parse(localStorage.getItem("user")) || { username: "Guest" };
      const existingBookings = JSON.parse(localStorage.getItem("bookings")) || [];
      
      const foodItems = cartItems.filter((item) => item.type === "Food");
      const tournamentItems = cartItems.filter((item) => item.type === "Tournament");

      const newBookings = cartItems
        .filter((item) => item.type === "Session")
        .map((item) => ({
          id: item.id,
          username: user.username,
          game: item.game,
          date: item.date,
          time: item.time,
          food: foodItems.length > 0 ? foodItems : null,
          status: "Approved",
          orderTotal: total.toFixed(2),
          couponUsed: appliedCoupon ? appliedCoupon.couponCode : null
        }));

      let adminNotifs = JSON.parse(localStorage.getItem("admin_notifications")) || [];
      let userNotifs = JSON.parse(localStorage.getItem(`notifications_${user.username}`)) || [];

    if (newBookings.length > 0) {

  try {
    for (const booking of newBookings) {
     await axios.post("http://localhost:8080/bookings", {
  username: booking.username,
  gameName: booking.game,
  bookingDate: booking.date,
  bookingTime: booking.time,
  duration: 1,
  status: "Approved",

foodOrders: foodItems.map(item => ({
  username: booking.username,
  itemName: item.name,
  quantity: item.quantity,
  price: item.price,
  status: "Approved"
}))
});
    }
  } catch (error) {
    console.error(error);
    alert("Booking save failed");
    return;
  }

  adminNotifs.unshift({
    id: Date.now() + Math.random(),
    message: `New booking: ${user.username} reserved ${newBookings.length} session(s).`,
    time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}),
    read: false
  });

  userNotifs.unshift({
    id: Date.now() + Math.random(),
    message: `Successfully booked ${newBookings.length} gaming session(s).`,
    time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}),
    read: false
  });
}else if (foodItems.length > 0) {
        const foodOrder = {
          id: `food-order-${Date.now()}`,
          username: user.username,
          game: "Food Order Only",
          date: new Date().toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" }),
          time: new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }),
          food: foodItems,
          status: "Approved",
          orderTotal: total.toFixed(2),
          couponUsed: appliedCoupon ? appliedCoupon.couponCode : null
        };
      try {
  const orderDateStr = new Date().toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
  const orderTimeStr = new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });
  for (const item of foodItems) {
  await axios.post("http://localhost:8080/food-orders", {
    username: user.username,
    itemName: item.name,
    quantity: item.quantity,
    price: item.price,
    orderDate: orderDateStr,
    orderTime: orderTimeStr
  });
}
} catch (error) {
  console.error(error);
  alert("Food order save failed");
  return;
}
        adminNotifs.unshift({ id: Date.now() + Math.random(), message: `New food order from ${user.username}.`, time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}), read: false });
        userNotifs.unshift({ id: Date.now() + Math.random(), message: `Your food order has been placed.`, time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}), read: false });
      }

      if (tournamentItems.length > 0) {
          tournamentItems.forEach(t => {
            userNotifs.unshift({ id: Date.now() + Math.random() + 1, message: `You successfully registered for ${t.name}`, time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}), read: false });
            userNotifs.unshift({ id: Date.now() + Math.random() + 2, message: `Tournament starts on ${t.date} at ${t.time}`, time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}), read: false });
            adminNotifs.unshift({ id: Date.now() + Math.random() + 3, message: `New registration: ${user.username} joined ${t.name}`, time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}), read: false });
          });
      }

      localStorage.setItem("admin_notifications", JSON.stringify(adminNotifs));
      localStorage.setItem(`notifications_${user.username}`, JSON.stringify(userNotifs));
      window.dispatchEvent(new Event("notificationsUpdated"));
try {

  const bookingList = newBookings.map(
    b => `${b.game} | ${b.date} | ${b.time}`
  );

  const foodList = foodItems.map(
    f => `${f.quantity} x ${f.name}`
  );

  const tournamentList = tournamentItems.map(
    t => `${t.name}`
  );

  await axios.post(
    "http://localhost:8080/email/order-confirmation",
    {
      email: user.email,
      username: user.username,
      total: total,
      paymentMethod: paymentMethod,

      bookings: bookingList,
      foods: foodList,
      tournaments: tournamentList
    }
  );

} catch (err) {
  console.error("Email failed:", err);
}
      setCheckoutState("success");
      clearCart();
    }, 2000);
  };

  const removeItem = (id, type) => {
    removeFromCart(id, type);
  };

  const suggestedCoupon = suggestBestCoupon();

  return (
    <>
      <Navbar toggleSidebar={toggleSidebar} />
      <div className="page-layout">
        <Sidebar isOpen={isSidebarOpen} />
        <main className="cart-page container main-content">
        <header className="cart-header-section">
          <span className="eyebrow">Checkout</span>
          <h1 className="cart-header">Your Cart</h1>
        </header>

        {checkoutState === "success" ? (
          <div className="checkout-success-card" style={{ maxWidth: '600px', margin: '60px auto', padding: '40px', textAlign: 'center', background: 'rgba(14, 165, 233, 0.08)', border: '1px solid rgba(56, 189, 248, 0.25)', borderRadius: '24px', backdropFilter: 'blur(12px)', boxShadow: '0 0 30px rgba(56, 189, 248, 0.15)' }}>
            <div className="success-icon" style={{ fontSize: '4rem', color: '#34d399', marginBottom: '16px', textShadow: '0 0 15px rgba(52, 211, 153, 0.5)' }}>✓</div>
            <h2 style={{ color: '#f8fafc', marginBottom: '12px', fontSize: '2rem' }}>Order Confirmed!</h2>
            <p style={{ color: '#cbd5e1', lineHeight: '1.6', marginBottom: '24px' }}>Your session, food items, and tournament registrations have been successfully confirmed.</p>
            
            <div style={{ background: 'rgba(15, 23, 42, 0.6)', borderRadius: '12px', padding: '20px', border: '1px solid rgba(255, 255, 255, 0.1)', textAlign: 'left' }}>
              <h3 style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.1)', paddingBottom: '10px', marginBottom: '15px', color: '#38bdf8' }}>Invoice Summary</h3>
              <p style={{ margin: '8px 0', color: '#cbd5e1' }}><strong>Order ID:</strong> #GS-{Math.floor(100000 + Math.random() * 900000)}</p>
             <p style={{ margin: '8px 0', color: '#cbd5e1' }}>
  <strong>Status:</strong>
  <span style={{ color: '#34d399' }}>
    Paid & Confirmed
  </span>
</p>

<p style={{ margin: '8px 0', color: '#cbd5e1' }}>
  <strong>Payment Method:</strong> {paymentMethod}
</p>
             <p style={{ margin: '8px 0', color: '#cbd5e1' }}><strong>Total Amount:</strong> ₹{(invoiceTotal).toFixed(2)}</p>
            </div>
            
            <button className="checkout-btn" style={{ marginTop: '30px' }} onClick={() => setCheckoutState("idle")}>
              Return to Menu
            </button>
          </div>
        ) : cartItems.length === 0 ? (
          <div className="empty-cart-message">
            <h2>Your cart is empty</h2>
            <p>Add some gaming sessions or food to get started.</p>
          </div>
        ) : (
          <div className="cart-layout">
            <div className="cart-items">
              {cartItems.map((item) => (
                <div className="cart-item" key={`${item.type}-${item.id}`}>
                  <div className="item-details">
                    <span className="item-type-badge">{item.type}</span>
                    <h3>{item.name}</h3>
                  </div>
                  <div className="item-actions">
                    <div className="item-price">₹{(item.price * item.quantity).toFixed(2)}</div>
                    <div className="cart-quantity-controls">
                      <button onClick={() => updateQuantity(item.id, item.type, item.quantity - 1)} disabled={item.quantity <= 1}>-</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.type, item.quantity + 1)}>+</button>
                    </div>
                    <button className="item-remove-btn" onClick={() => removeItem(item.id, item.type)}>Remove</button>
                  </div>
                </div>
              ))}
            </div>

            <div className={`cart-summary ${showConfetti ? 'confetti-glow' : ''}`}>
              <h3>Order Summary</h3>
              <div className="summary-row">
                <span>Subtotal</span>
                <span>₹{subtotal.toFixed(2)}</span>
              </div>

              <div className="coupon-section">
                {!appliedCoupon ? (
                  <>
                    <div className="coupon-input-group">
                      <input 
                        type="text" 
                        placeholder={hasCombo ? "Coupons disabled for combos" : "Enter Coupon Code"}
                        value={couponInput} 
                        onChange={(e) => setCouponInput(e.target.value)} 
                        className="coupon-input" 
                        disabled={hasCombo}
                      />
                      <button 
                        onClick={() => handleApplyCoupon()} 
                        className="coupon-apply-btn"
                        disabled={hasCombo}
                      >Apply</button>
                    </div>
                    {hasCombo && <p className="coupon-msg error" style={{textAlign: 'center'}}>Coupons are not valid with combo offers.</p>}
                    {suggestedCoupon && !hasCombo && (
                      <div className="suggested-coupon" onClick={() => handleApplyCoupon(suggestedCoupon.couponCode)}>
                        💡 Use <strong>{suggestedCoupon.couponCode}</strong> for maximum savings!
                      </div>
                    )}
                  </>
                ) : (
                  <div className="applied-coupon-badge">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span className="offer-tag">🏷️ {appliedCoupon.couponCode}</span>
                      <span style={{ color: '#34d399', fontWeight: 'bold' }}>Applied</span>
                    </div>
                    <button className="remove-coupon-btn" onClick={handleRemoveCoupon}>✕</button>
                  </div>
                )}
                {couponMsg && <p className={`coupon-msg ${couponMsg.type}`}>{couponMsg.text}</p>}
              </div>

              {discountAmt > 0 && (
                <div className="summary-row discount-row">
                  <span>Discount ({appliedCoupon?.couponCode})</span>
                  <span>-₹{discountAmt.toFixed(2)}</span>
                </div>
              )}

              <div className="summary-row">
                <span>Tax & Fees</span>
                <span>₹{tax.toFixed(2)}</span>
              </div>
              <div className="summary-row total">
                <span>Total</span>
                <span>₹{total.toFixed(2)}</span>
              </div>
              
              <button
  className="checkout-btn"
 onClick={() => setShowPaymentModal(true)}
>
  Proceed To Payment
</button>
            </div>
          </div>
        )}
        </main>
      </div>
      {showPaymentModal && (
<div className="payment-overlay">

<style>{`
  .payment-brand-card {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 16px;
    background: rgba(255,255,255,0.04);
    border: 1px solid rgba(56,189,248,0.15);
    border-radius: 14px;
    cursor: pointer;
    transition: all .25s ease;
  }
  .payment-brand-card:hover {
    transform: translateY(-3px);
    border-color: #38bdf8;
    box-shadow: 0 0 20px rgba(56,189,248,.35);
  }
  .payment-brand-card img {
    width: 42px;
    height: 42px;
    object-fit: contain;
    background: white;
    border-radius: 10px;
    padding: 4px;
  }
  .payment-brand-card span {
    color: #fff;
    font-weight: 600;
  }
`}</style>

<div className="payment-modal">

<div className="payment-header">
<h2>GameSphere Secure Checkout</h2>
<p>100% Secure Payment Gateway</p>
</div>

<div className="payment-total">
₹ {total.toFixed(2)}
</div>
<div className="trust-badges" style={{ display: 'flex', gap: '15px', justifyContent: 'center', fontSize: '0.8rem', color: '#34d399', margin: '10px 0 20px 0' }}>
  <span>✓ Secure Payment</span>
  <span>✓ PCI DSS Compliant</span>
  <span>✓ 256-bit Encryption</span>
</div>

<div className="payment-methods">

<div
className={`method-card ${paymentMethod === "upi" ? "active" : ""}`}
onClick={() => setPaymentMethod("upi")}
>
📱 UPI
</div>

<div
className={`method-card ${paymentMethod === "card" ? "active" : ""}`}
onClick={() => setPaymentMethod("card")}
>
💳 Cards
</div>

<div
className={`method-card ${paymentMethod === "netbanking" ? "active" : ""}`}
onClick={() => setPaymentMethod("netbanking")}
>
🏦 Net Banking
</div>

</div>

{paymentMethod === "upi" && (
<div className="payment-section">

<div className="payment-brands" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '20px' }}>
  <div className="payment-brand-card" onClick={() => { setUpiId("example@ybl"); setPaymentError(""); }}>
      <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSaHTVQ-nZUB-be0LGGQv0Nyqw3a9_sUfehSia5PPRoew&s" alt="PhonePe" onError={(e) => { e.currentTarget.src = "https://cdn-icons-png.flaticon.com/512/1086/1086741.png"; }} />
      <span>PhonePe</span>
  </div>
  <div className="payment-brand-card" onClick={() => { setUpiId("example@okaxis"); setPaymentError(""); }}>
      <img src="https://cdn-icons-png.flaticon.com/512/6124/6124998.png" alt="Google Pay" onError={(e) => { e.currentTarget.src = "https://cdn-icons-png.flaticon.com/512/1086/1086741.png"; }} />
      <span>Google Pay</span>
  </div>
  <div className="payment-brand-card" onClick={() => { setUpiId("example@paytm"); setPaymentError(""); }}>
      <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTzxD9XNv6D3MWdTai126H_Gr8WD-c61AHuy0VMoTuk6w&s=10" alt="Paytm" onError={(e) => { e.currentTarget.src = "https://cdn-icons-png.flaticon.com/512/1086/1086741.png"; }} />
      <span>Paytm</span>
  </div>
  <div className="payment-brand-card" onClick={() => { setUpiId("example@upi"); setPaymentError(""); }}>
      <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1IceoYv5-sGST1Jo3G1J5K_X1WZ2URC5jrO0ME8QzEg&s=10" alt="BHIM UPI" onError={(e) => { e.currentTarget.src = "https://cdn-icons-png.flaticon.com/512/1086/1086741.png"; }} />
      <span>BHIM UPI</span>
  </div>
</div>

<input
className="payment-input"
placeholder="Enter UPI ID (e.g. example@paytm)"
value={upiId}
onChange={(e) => {
  setUpiId(e.target.value);
  setPaymentError("");
}}
/>

{paymentError && <div style={{color: '#ef4444', fontSize: '0.85rem', marginTop: '8px', textAlign: 'left'}}>{paymentError}</div>}

</div>
)}

{paymentMethod === "card" && (
<div className="payment-section">

<div style={{ fontSize: '0.85rem', color: '#94a3b8', marginBottom: '15px', textAlign: 'center' }}>
  Accepted Cards: <strong style={{color: '#cbd5e1'}}>[Visa] [Mastercard] [RuPay] [Amex]</strong>
</div>

<input
className="payment-input"
placeholder="Card Number"
/>

<div className="card-row">

<input
className="payment-input"
placeholder="MM/YY"
/>

<input
className="payment-input"
placeholder="CVV"
/>

</div>

<input
className="payment-input"
placeholder="Card Holder Name"
/>

</div>
)}

{paymentMethod === "netbanking" && (
<div className="payment-section">

<div className="payment-brands" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '20px' }}>
  <div className="payment-brand-card">
      <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5m2uMHmF09cJ-O6Vv0t6h2JvCuo-JzEHaAysXW7zxzw&s=10" alt="ICICI" onError={(e) => { e.currentTarget.src = "https://cdn-icons-png.flaticon.com/512/2830/2830284.png"; }} />
      <span>ICICI Bank</span>
  </div>
  <div className="payment-brand-card">
      <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ7sfS9jVnm4AVSxsIiDPeE3-5PUM0aVPSgd8vjtauJXQ&s=10" alt="SBI" onError={(e) => { e.currentTarget.src = "https://cdn-icons-png.flaticon.com/512/2830/2830284.png"; }} />
      <span>SBI</span>
  </div>
  <div className="payment-brand-card">
      <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSvtiIrhI7KhjETiTor4sc3hWGfJgpnQcoCTEvinSD2-g&s=10" alt="HDFC" onError={(e) => { e.currentTarget.src = "https://cdn-icons-png.flaticon.com/512/2830/2830284.png"; }} />
      <span>HDFC Bank</span>
  </div>
  <div className="payment-brand-card">
      <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRiWAA23EabArolU11wYKBOwaQBnwh1Ih8vx2Vi4AscNA&s=10" alt="Axis" onError={(e) => { e.currentTarget.src = "https://cdn-icons-png.flaticon.com/512/2830/2830284.png"; }} />
      <span>Axis Bank</span>
  </div>
</div>

<select className="payment-input">
<option>Other Banks...</option>
<option>Kotak Mahindra Bank</option>
<option>Bank of Baroda</option>
<option>Punjab National Bank</option>
</select>

</div>
)}

<div className="transaction-details" style={{ fontSize: '0.85rem', color: '#cbd5e1', marginBottom: '20px', textAlign: 'center' }}>
  <div>Order ID : GS{Math.floor(10000000 + Math.random() * 90000000)}</div>
  <div>Transaction Charges : ₹0</div>
</div>

<div className="payment-actions">

<button
className="cancel-payment-btn"
onClick={() => {
  setShowPaymentModal(false);
  setPaymentError("");
}}
>
Cancel
</button>

<button
className="pay-now-btn"
onClick={() => {
  if (paymentMethod === "upi" && (!upiId || !upiId.includes("@"))) {
    setPaymentError("Please enter a valid UPI ID (e.g., example@paytm)");
    return;
  }
  setPaymentError("");
setShowPaymentModal(false);
handleCheckout();
}}
>
Pay ₹ {total.toFixed(2)}
</button>

</div>

</div>
</div>
)}
    </>
  );
}

export default Cart;