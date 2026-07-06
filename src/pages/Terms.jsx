import React, { useState, useEffect, useRef } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { FaBook, FaCreditCard, FaGamepad, FaUtensils, FaTrophy, FaBirthdayCake, FaUserSecret, FaExclamationTriangle, FaHeadset, FaSearch, FaDownload, FaChevronDown, FaEdit } from "react-icons/fa";
import "./Terms.css";

const DEFAULT_SECTIONS = [
  { id: "booking", icon: "FaBook", title: "Booking Rules", content: "All bookings must be made through our official website or app. Cancellations made 24 hours prior to the session are eligible for a 90% refund. Cancellations within 24 hours receive a 50% refund. No-shows are non-refundable." },
  { id: "payment", icon: "FaCreditCard", title: "Payment Rules", content: "We accept all major credit cards, debit cards, and digital wallets. All payments are processed securely. Full payment is required at the time of booking to confirm your slot. All prices are inclusive of applicable taxes." },
  { id: "gaming", icon: "FaGamepad", title: "Gaming Rules & Conduct", content: "Respect all lounge equipment. Any damage to hardware will result in a penalty fee. Cheating, hacking, or using unauthorized software is strictly prohibited and will lead to an immediate ban without a refund. Be respectful to fellow gamers." },
  { id: "food", icon: "FaUtensils", title: "Food & Drinks Policy", content: "No outside food or beverages are allowed inside the lounge. You can order from our extensive menu, and our staff will deliver it directly to your gaming station. Please dispose of waste in the designated bins." },
  { id: "tournament", icon: "FaTrophy", title: "Tournament Rules", content: "All tournament participants must register before the deadline. Eligibility criteria must be met. All decisions by tournament organizers are final. Unsportsmanlike conduct will result in disqualification." },
  { id: "birthday", icon: "FaBirthdayCake", title: "Birthday Offer Rules", content: "The birthday offer is valid only on the user's registered date of birth. A valid ID may be required for verification. The offer is non-transferable and cannot be combined with other promotions." },
  { id: "privacy", icon: "FaUserSecret", title: "Privacy Policy", content: "We collect personal data for booking and account management purposes only. Your data is stored securely and will not be shared with third parties without your consent. We use cookies to enhance your browsing experience." },
  { id: "safety", icon: "FaExclamationTriangle", title: "Safety Guidelines", content: "In case of an emergency, please follow the instructions of the lounge staff. GameSphere is not responsible for any lost or stolen personal belongings. Please be aware of your surroundings and report any suspicious activity." },
  { id: "support", icon: "FaHeadset", title: "Contact & Support", content: "For any queries or support, please contact our help desk at support@gamesphere.com or visit the front desk. Our team is available 24/7 to assist you with any issues." },
];

const getIcon = (iconName) => {
  switch (iconName) {
    case "FaCreditCard": return <FaCreditCard />;
    case "FaGamepad": return <FaGamepad />;
    case "FaUtensils": return <FaUtensils />;
    case "FaTrophy": return <FaTrophy />;
    case "FaBirthdayCake": return <FaBirthdayCake />;
    case "FaUserSecret": return <FaUserSecret />;
    case "FaExclamationTriangle": return <FaExclamationTriangle />;
    case "FaHeadset": return <FaHeadset />;
    case "FaBook":
    default: return <FaBook />;
  }
};

function Terms() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(() => localStorage.getItem("sidebarOpen") === "true");
  
  const [sections, setSections] = useState(() => {
    const stored = JSON.parse(localStorage.getItem("terms_sections"));
    return stored && stored.length > 0 ? stored : DEFAULT_SECTIONS;
  });
  const [lastUpdated, setLastUpdated] = useState(() => {
    return localStorage.getItem("terms_last_updated") || "May 28, 2026";
  });

  const [openAccordion, setOpenAccordion] = useState(sections[0]?.id);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeSection, setActiveSection] = useState(sections[0]?.id);
  const sectionRefs = useRef({});

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSection, setEditingSection] = useState(null);

  const user = JSON.parse(localStorage.getItem("user")) || {};
  const isAdmin = user.role === "admin";

  const toggleSidebar = () => setIsSidebarOpen(p => { localStorage.setItem("sidebarOpen", String(!p)); return !p; });

  const toggleAccordion = (id) => {
    setOpenAccordion(openAccordion === id ? null : id);
  };

  const filteredSections = sections.filter(s => 
    s.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    s.content.toLowerCase().includes(searchTerm.toLowerCase())
  );

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-50% 0px -50% 0px", threshold: 0 }
    );

    Object.values(sectionRefs.current).forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, [filteredSections]);

  const handleEditClick = (section) => {
    setEditingSection(section);
    setIsModalOpen(true);
  };

  const handleSaveSection = (e) => {
    e.preventDefault();
    const updated = sections.map(s => s.id === editingSection.id ? editingSection : s);
    setSections(updated);
    localStorage.setItem("terms_sections", JSON.stringify(updated));
    const dateStr = new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
    setLastUpdated(dateStr);
    localStorage.setItem("terms_last_updated", dateStr);
    setIsModalOpen(false);
    setEditingSection(null);
  };

  return (
    <>
      <Navbar toggleSidebar={toggleSidebar} />
      <div className="page-layout">
        <Sidebar isOpen={isSidebarOpen} />
        <main className="terms-page container main-content">
          <header className="terms-header">
            <span className="eyebrow">Policies & Guidelines</span>
            <h1>Terms & Conditions</h1>
            <p>Please read our terms carefully to ensure a smooth and enjoyable gaming experience for everyone.</p>
          </header>

          <div className="terms-layout">
            <aside className="terms-sticky-nav">
              <h4>On this page</h4>
              <nav>
                {filteredSections.map(section => (
                  <a 
                    key={section.id} 
                    href={`#${section.id}`} 
                    className={`sticky-nav-link ${activeSection === section.id ? 'active' : ''}`}
                  >
                    {section.title}
                  </a>
                ))}
              </nav>
            </aside>

            <div className="terms-content">
              <div className="terms-top-bar">
                <div className="search-bar">
                  <FaSearch className="search-icon" />
                  <input 
                    type="text" 
                    placeholder="Search policies..." 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <div className="meta-info">
                  <span>Last Updated: {lastUpdated}</span>
                  <button className="download-btn"><FaDownload /> Download PDF</button>
                </div>
              </div>

              <div className="accordion-container">
                {filteredSections.map(section => (
                  <div 
                    key={section.id} 
                    id={section.id} 
                    className="accordion-item glass-card"
                    ref={el => sectionRefs.current[section.id] = el}
                  >
                    <button className="accordion-header" onClick={() => toggleAccordion(section.id)}>
                      <div className="header-content">
                        <span className="accordion-icon">{getIcon(section.icon)}</span>
                        <h3>{section.title}</h3>
                      </div>
                      <FaChevronDown className={`chevron-icon ${openAccordion === section.id ? 'open' : ''}`} />
                    </button>
                    <div className={`accordion-content ${openAccordion === section.id ? 'open' : ''}`}>
                      <p>{section.content}</p>
                      {isAdmin && (
                        <div style={{ padding: '0 20px 20px 60px', marginTop: '-10px' }}>
                          <button 
                            type="button"
                            onClick={() => handleEditClick(section)}
                            style={{ fontSize: '0.85rem', padding: '6px 12px', background: 'rgba(56, 189, 248, 0.1)', color: '#38bdf8', border: '1px solid rgba(56, 189, 248, 0.3)', borderRadius: '6px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 'bold' }}
                          >
                            <FaEdit /> Edit Section
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
                {filteredSections.length === 0 && (
                  <div className="no-results-card glass-card">
                    <h3>No policies found for "{searchTerm}"</h3>
                    <p>Try searching for a different keyword.</p>
                  </div>
                )}
              </div>

              <div className="accept-terms glass-card">
                <input type="checkbox" id="accept" />
                <label htmlFor="accept">I have read and agree to the GameSphere Terms & Conditions.</label>
              </div>
            </div>
          </div>
        </main>
      </div>

      {isModalOpen && editingSection && (
        <div className="modal-overlay">
          <div className="modal-content glass-modal">
            <h2 style={{ color: '#f8fafc', marginBottom: '20px', textAlign: 'left' }}>Edit Policy Section</h2>
            <form onSubmit={handleSaveSection}>
              <div className="form-group" style={{ marginBottom: '15px', textAlign: 'left' }}>
                <label>Section Title</label>
                <input 
                  type="text" 
                  required 
                  value={editingSection.title} 
                  onChange={e => setEditingSection({...editingSection, title: e.target.value})} 
                />
              </div>
              <div className="form-group" style={{ marginBottom: '20px', textAlign: 'left' }}>
                <label>Content</label>
                <textarea 
                  rows="6" 
                  required 
                  value={editingSection.content} 
                  onChange={e => setEditingSection({...editingSection, content: e.target.value})}
                ></textarea>
              </div>
              <div className="modal-actions">
                <button type="button" className="cancel-btn" onClick={() => setIsModalOpen(false)}>Cancel</button>
                <button type="submit" className="save-btn">Save Changes</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

export default Terms;