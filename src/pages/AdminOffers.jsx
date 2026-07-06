import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import "./AdminOffers.css";
import axios from "axios";


function AdminOffers() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(() => localStorage.getItem("sidebarOpen") === "true");
  const [offers, setOffers] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [itemToDelete, setItemToDelete] = useState(null);
  const [formData, setFormData] = useState({
    title: "", type: "coupon", description: "", couponCode: "", discount: "", minOrder: "0", expiryDate: "", image: "", comboPrice: "", oldPrice: "", enabled: true
  });

 useEffect(() => {
  loadOffers();
}, []);

const loadOffers = async () => {
  try {
    const response = await axios.get(
      "http://localhost:8080/offers"
    );
    setOffers(response.data);
  } catch (error) {
    console.error(error);
  }
};



  const toggleSidebar = () => setIsSidebarOpen(p => { localStorage.setItem("sidebarOpen", String(!p)); return !p; });

  const handleAdd = () => {
    setEditingItem(null);
    setFormData({ title: "", type: "coupon", description: "", couponCode: "", discount: "", minOrder: "0", expiryDate: "", image: "", comboPrice: "", oldPrice: "", enabled: true });
    setIsModalOpen(true);
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setFormData({ ...item });
    setIsModalOpen(true);
  };

const confirmDelete = async () => {

  if (!itemToDelete) return;

  await axios.delete(
    `http://localhost:8080/offers/${itemToDelete}`
  );

  setItemToDelete(null);

  loadOffers();
};

 const handleToggle = async (id) => {

  const offer = offers.find(
    o => o.id === id
  );

  await axios.put(
    `http://localhost:8080/offers/${id}`,
    {
      ...offer,
      enabled: !offer.enabled
    }
  );

  loadOffers();
};
const handleSave = async (e) => {

  e.preventDefault();

  try {

    if (editingItem) {

      await axios.put(
        `http://localhost:8080/offers/${editingItem.id}`,
        {
          ...editingItem,
          ...formData
        }
      );

    } else {

      await axios.post(
        "http://localhost:8080/offers",
        formData
      );

    }

    await loadOffers();

    setIsModalOpen(false);

  } catch (error) {

    console.error(error);

  }
};

  return (
    <>
      <Navbar toggleSidebar={toggleSidebar} />
      <div className="page-layout">
        <Sidebar isOpen={isSidebarOpen} />
        <main className="admin-food-page container admin-panel main-content">
          <div className="admin-card">
            <span className="eyebrow">Promotions & Discounts</span>
            <div className="admin-food-header">
              <h2>Manage Offers</h2>
              <button className="add-food-btn" onClick={handleAdd}>+ Add New Offer</button>
            </div>
            <p>Control the active coupons, combos, and birthday discounts available across the lounge.</p>
          
            <div className="table-responsive">
              <table className="admin-food-table">
                <thead>
                  <tr>
                    <th>Type</th>
                    <th>Offer Details</th>
                    <th>Code / Discount</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {offers.map(o => (
                    <tr key={o.id} className={!o.enabled ? "disabled-row" : ""}>
                      <td><span className={`type-badge ${o.type}`}>{o.type}</span></td>
                      <td>
                        <strong>{o.title}</strong>
                        <div className="item-desc">{o.description}</div>
                      </td>
                      <td>
                        {o.type === 'combo' ? (
                          <span className="price-tag">₹{o.comboPrice} <del>₹{o.oldPrice}</del></span>
                        ) : (
                          <><span className="code-tag">{o.couponCode}</span> <br/><span className="text-cyan">{o.discount}% OFF</span></>
                        )}
                      </td>
                      <td>
                        <button className={`toggle-btn ${o.enabled ? 'on' : 'off'}`} onClick={() => handleToggle(o.id)}>
                          {o.enabled ? 'Active' : 'Disabled'}
                        </button>
                      </td>
                      <td>
                        <div className="action-btns">
                          <button className="edit-btn" onClick={() => handleEdit(o)}>Edit</button>
                          <button className="delete-btn" onClick={() => setItemToDelete(o.id)}>Delete</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>

      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content large-modal glass-modal">
            <h2>{editingItem ? "Edit Offer" : "Add Offer"}</h2>
            <form onSubmit={handleSave}>
              <div className="form-grid">
                <div className="form-group">
                  <label>Title</label>
                  <input type="text" required value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} />
                </div>
                <div className="form-group">
                  <label>Type</label>
                  <select value={formData.type} onChange={e => setFormData({...formData, type: e.target.value})}>
                    <option value="coupon">Coupon</option>
                    <option value="combo">Combo</option>
                    <option value="birthday">Birthday</option>
                  </select>
                </div>
                <div className="form-group full-width">
                  <label>Description</label>
                  <textarea rows="2" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})}></textarea>
                </div>
                
                {formData.type !== 'combo' && (
                  <>
                    <div className="form-group"><label>Coupon Code</label><input type="text" required value={formData.couponCode} onChange={e => setFormData({...formData, couponCode: e.target.value.toUpperCase()})} /></div>
                    <div className="form-group"><label>Discount (%)</label><input type="number" required value={formData.discount} onChange={e => setFormData({...formData, discount: e.target.value})} /></div>
                  </>
                )}
                {formData.type === 'combo' && (
                  <>
                    <div className="form-group"><label>Combo Price (₹)</label><input type="number" required value={formData.comboPrice} onChange={e => setFormData({...formData, comboPrice: e.target.value})} /></div>
                    <div className="form-group"><label>Old Price (₹)</label><input type="number" required value={formData.oldPrice} onChange={e => setFormData({...formData, oldPrice: e.target.value})} /></div>
                    <div className="form-group full-width"><label>Image URL</label><input type="url" required value={formData.image} onChange={e => setFormData({...formData, image: e.target.value})} /></div>
                  </>
                )}
                <div className="form-group"><label>Min Order Amount (₹)</label><input type="number" value={formData.minOrder} onChange={e => setFormData({...formData, minOrder: e.target.value})} /></div>
                <div className="form-group"><label>Expiry Date</label><input type="date" value={formData.expiryDate} onChange={e => setFormData({...formData, expiryDate: e.target.value})} /></div>
              </div>
              <div className="modal-actions">
                <button type="button" className="cancel-btn" onClick={() => setIsModalOpen(false)}>Cancel</button>
                <button type="submit" className="save-btn">Save Offer</button>
              </div>
            </form>
          </div>
        </div>
      )}
      
      {itemToDelete && (
        <div className="modal-overlay">
          <div className="confirm-dialog">
            <h3>Confirm Deletion</h3>
            <p>Delete this offer permanently?</p>
            <div className="modal-actions">
              <button className="cancel-btn" onClick={() => setItemToDelete(null)}>Cancel</button>
              <button className="delete-btn" onClick={confirmDelete}>Delete</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default AdminOffers;