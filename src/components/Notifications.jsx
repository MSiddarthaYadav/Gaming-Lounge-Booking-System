import React, { useState, useEffect, useRef } from 'react';

export const addNotification = (message, forAdmin = false, username = "") => {
  const key = forAdmin ? "admin_notifications" : `notifications_${username}`;
  const notifs = JSON.parse(localStorage.getItem(key)) || [];
  notifs.unshift({ id: Date.now() + Math.random(), message, read: false, time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) });
  localStorage.setItem(key, JSON.stringify(notifs));
  window.dispatchEvent(new Event("notificationsUpdated"));
};

export default function Notifications() {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const user = JSON.parse(localStorage.getItem("user")) || {};
  const storageKey = user.role === "admin" ? "admin_notifications" : `notifications_${user.username}`;
  const notificationsRef = useRef(null);

  useEffect(() => {
    const loadNotifs = () => {
      const stored = JSON.parse(localStorage.getItem(storageKey)) || [];
      setNotifications(stored);
    };
    loadNotifs();
    window.addEventListener("notificationsUpdated", loadNotifs);
    return () => window.removeEventListener("notificationsUpdated", loadNotifs);
  }, [storageKey]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (notificationsRef.current && !notificationsRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAsRead = () => {
    setIsOpen(!isOpen);
    if (!isOpen && unreadCount > 0) {
      const updated = notifications.map(n => ({ ...n, read: true }));
      setNotifications(updated);
      localStorage.setItem(storageKey, JSON.stringify(updated));
      window.dispatchEvent(new Event("notificationsUpdated"));
    }
  };

  return (
    <div ref={notificationsRef} style={{ position: 'relative', display: 'flex', alignItems: 'center', zIndex: 1100 }}>
      <button 
        onClick={markAsRead}
        style={{
          background: 'transparent', border: 'none',
          color: '#cbd5e1', fontSize: '1.4rem', padding: '4px',
          cursor: 'pointer', position: 'relative',
          display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s ease'
        }}
        onMouseOver={e => { e.currentTarget.style.color = '#fff'; e.currentTarget.style.transform = 'scale(1.1)'; }}
        onMouseOut={e => { e.currentTarget.style.color = '#cbd5e1'; e.currentTarget.style.transform = 'scale(1)'; }}
      >
        🔔
        {unreadCount > 0 && (
          <span style={{
            position: 'absolute', top: '-2px', right: '-4px', background: '#ef4444',
            color: '#fff', fontSize: '0.65rem', fontWeight: 'bold', borderRadius: '50%',
            width: '18px', height: '18px', display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 0 8px rgba(239, 68, 68, 0.6)'
          }}>
            {unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <div style={{
          position: 'absolute', top: '120%', right: '0', width: '320px',
          background: 'rgba(15, 23, 42, 0.95)', backdropFilter: 'blur(12px)',
          border: '1px solid rgba(56, 189, 248, 0.3)', borderRadius: '16px',
          boxShadow: '0 10px 40px rgba(0, 0, 0, 0.6), 0 0 20px rgba(56, 189, 248, 0.1)',
          overflow: 'hidden', animation: 'fadeInDown 0.3s ease-out', transition: 'all 0.3s'
        }}>
          <div style={{ padding: '16px', background: 'rgba(255, 255, 255, 0.05)', fontWeight: 'bold', borderBottom: '1px solid rgba(56, 189, 248, 0.2)', color: '#f8fafc', display: 'flex', justifyContent: 'space-between' }}>
            <span>Notifications</span>
            {notifications.length > 0 && (
              <span style={{ fontSize: '0.8rem', color: '#94a3b8', cursor: 'pointer', transition: 'color 0.2s' }} onMouseOver={e => e.currentTarget.style.color = '#fff'} onMouseOut={e => e.currentTarget.style.color = '#94a3b8'} onClick={() => { setNotifications([]); localStorage.setItem(storageKey, "[]"); window.dispatchEvent(new Event("notificationsUpdated")); }}>Clear All</span>
            )}
          </div>
          <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
            {notifications.length === 0 ? (
              <div style={{ padding: '30px', textAlign: 'center', color: '#94a3b8' }}>No new messages</div>
            ) : (
              notifications.map((n, i) => (
                <div key={i} style={{ padding: '16px', borderBottom: '1px solid rgba(255, 255, 255, 0.05)', background: n.read ? 'transparent' : 'rgba(56, 189, 248, 0.08)', transition: 'background 0.2s' }}>
                  <p style={{ margin: '0 0 6px 0', fontSize: '0.9rem', color: n.read ? '#cbd5e1' : '#f8fafc', lineHeight: '1.4' }}>{n.message}</p>
                  <small style={{ color: '#64748b', fontSize: '0.75rem' }}>{n.time}</small>
                </div>
              ))
            )}
          </div>
          <style>{`
            @keyframes fadeInDown {
              from { opacity: 0; transform: translateY(-10px) scale(0.95); }
              to { opacity: 1; transform: translateY(0) scale(1); }
            }
          `}</style>
        </div>
      )}
    </div>
  );
}