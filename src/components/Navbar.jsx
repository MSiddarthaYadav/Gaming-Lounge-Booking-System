import React from "react";
import { useNavigate, Link, NavLink } from "react-router-dom";
import { FaBars } from "react-icons/fa";
import { useCart } from "./CartContext.jsx";
import Notifications from "./Notifications.jsx";

function Navbar({ toggleSidebar }) {
  const navigate = useNavigate();
  const { cartItems } = useCart() || { cartItems: [] };
  const user = JSON.parse(localStorage.getItem("user")) || {};

  const logout = () => {
    if (user.username && user.role !== "admin") {
      localStorage.removeItem(`notifications_${user.username}`);
    }
    localStorage.removeItem("user");
    window.dispatchEvent(new Event("userChange"));
    navigate("/login");
  };

  const isAdmin = user.role === "admin";
  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <header className="navbar" style={{ position: 'sticky', top: 0, zIndex: 9999 }}>
      <div className="navbar-brand-group" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        {toggleSidebar && (
          <button className="menu-toggle-btn" onClick={toggleSidebar} style={{ background: 'transparent', border: 'none', color: '#fff', fontSize: '1.5rem', cursor: 'pointer', display: 'flex', alignItems: 'center', padding: '0.25rem' }}>
            <FaBars />
          </button>
        )}
        <Link to={isAdmin ? "/admin" : "/"} className="logo" style={{ textDecoration: 'none', color: 'inherit', cursor: 'pointer' }}>
          <h2>GameSphere</h2>
          <span>Gaming Lounge</span>
        </Link>
      </div>

      <nav className="nav-links">
        {isAdmin ? (
          <>
            <NavLink to="/admin" end>Admin Dashboard</NavLink>
            <NavLink to="/admin/add">Edit Schedule</NavLink>
            <NavLink to="/admin/manage">Reservations</NavLink>
            <NavLink to="/tournaments">Tournaments</NavLink>
            <NavLink to="/admin/food">Food Menu</NavLink>
            <NavLink to="/admin/offers">Manage Offers</NavLink>
          </>
        ) : (
          <>
            <NavLink to="/" end>Dashboard</NavLink>
            <NavLink to="/book">Reserve</NavLink>
            <NavLink to="/my">Reservations</NavLink>
            <NavLink to="/tournaments">Tournaments</NavLink>
            <NavLink to="/food">Food</NavLink>
            <NavLink to="/offers">Offers</NavLink>
            <NavLink to="/cart" style={{ position: 'relative' }}>
              Cart
              {cartCount > 0 && (
                <span className="cart-badge">{cartCount}</span>
              )}
            </NavLink>
          </>
        )}
      </nav>

      <div className="navbar-actions" style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
        <Notifications />
        <span 
          className="user-chip" 
          onClick={() => navigate("/profile")} 
          style={{ cursor: 'pointer', transition: 'background 0.2s', display: 'inline-block', padding: '8px 16px', background: 'rgba(255, 255, 255, 0.08)', borderRadius: '99px', color: '#e2e8f0', fontWeight: '600' }} 
          onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(56, 189, 248, 0.2)'} 
          onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.08)'}
        >
          Hi, {user.username || "Guest"}
        </span>
        <button className="logout-btn" onClick={logout}>
          Logout
        </button>
      </div>
    </header>
  );
}

export default Navbar;
