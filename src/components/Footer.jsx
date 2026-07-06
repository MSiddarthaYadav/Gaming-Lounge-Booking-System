import React, { useEffect, useState } from "react";
import "./Footer.css";

function Footer() {
  const [footerData, setFooterData] = useState({
    about: "Experience the ultimate gaming setup with premium consoles, VR, and PC arenas.",
    email: "gamesphere.lounge@gmail.com",
    phone: "+1 (555) 000-0000",
    copyright: "© 2026 GameSphere Gaming Lounge. All rights reserved."
  });

  useEffect(() => {
    const loadFooter = () => {
      const stored = JSON.parse(localStorage.getItem("site_footer"));
      if (stored) setFooterData(stored);
    };
    loadFooter();
    window.addEventListener("footerUpdated", loadFooter);
    return () => window.removeEventListener("footerUpdated", loadFooter);
  }, []);

  return (
    <footer className="dashboard-footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>GameSphere</h3>
          <p>{footerData.about}</p>
        </div>
        <div className="footer-section">
          <h3>Contact Us</h3>
          <p>Email: {footerData.email}</p>
          <p>Phone: {footerData.phone}</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>{footerData.copyright}</p>
      </div>
    </footer>
  );
}

export default Footer;