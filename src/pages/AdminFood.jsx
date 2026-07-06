import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import "./AdminFood.css";
import axios from "axios";

const CATEGORIES = ["Fast Food", "Snacks", "Soft Drinks", "Energy Drinks", "Desserts"];

function AdminFood() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(() => {
    return localStorage.getItem("sidebarOpen") === "true";
  });

  const [foodItems, setFoodItems] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [itemToDelete, setItemToDelete] = useState(null);
  const [formData, setFormData] = useState({ name: "", category: "Fast Food", description: "", price: "", image: "" });

  useEffect(() => {
  fetchFoodItems();
}, []);

const fetchFoodItems = async () => {
  try {
    const response = await axios.get(
      "http://localhost:8080/menu-items"
    );

    setFoodItems(response.data);
  } catch (error) {
    console.error("Error loading menu items", error);
  }
};

  const toggleSidebar = () => {
    setIsSidebarOpen((prev) => {
      const newState = !prev;
      localStorage.setItem("sidebarOpen", String(newState));
      return newState;
    });
  };

  const handleAdd = () => {
    setEditingItem(null);
    setFormData({ name: "", category: "Fast Food", description: "", price: "", image: "" });
    setIsModalOpen(true);
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setFormData({ name: item.name, category: item.category, description: item.description || "", price: item.price, image: item.image });
    setIsModalOpen(true);
  };

  const confirmDelete = async () => {
  try {
    await axios.delete(
      `http://localhost:8080/menu-items/${itemToDelete}`
    );

    fetchFoodItems();
    setItemToDelete(null);

  } catch (error) {
    console.error("Error deleting item:", error);
  }
};
 const handleSave = async (e) => {
  e.preventDefault();

  try {
    const itemData = {
      name: formData.name,
      category: formData.category,
      description: formData.description,
      price: parseFloat(formData.price),
      image: formData.image
    };

    if (editingItem) {

      await axios.put(
        `http://localhost:8080/menu-items/${editingItem.id}`,
        itemData
      );

    } else {

      await axios.post(
        "http://localhost:8080/menu-items",
        itemData
      );

    }

    fetchFoodItems();
    setIsModalOpen(false);

  } catch (error) {
    console.error("Error saving item:", error);
  }
};

  return (
    <>
      <Navbar toggleSidebar={toggleSidebar} />
      <div className="page-layout">
        <Sidebar isOpen={isSidebarOpen} />
        <main className="admin-food-page container admin-panel main-content">
          <div className="admin-card">
            <span className="eyebrow">Lounge Menu</span>
            <div className="admin-food-header">
              <h2>Manage Food Menu</h2>
              <button className="add-food-btn" onClick={handleAdd}>+ Add New Item</button>
            </div>
            <p>Update snacks, drinks, and combos available for players to order directly to their setups.</p>
          
            <div className="table-responsive">
              <table className="admin-food-table">
                <thead>
                  <tr>
                    <th>Image</th>
                    <th>Item Name</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {foodItems.map((item) => (
                    <tr key={item.id}>
                      <td>
                        <div className="food-img-cell">
                          <img src={item.image} alt={item.name} onError={(e) => e.currentTarget.src = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=150&q=60"} />
                        </div>
                      </td>
                      <td>
                        <strong>{item.name}</strong>
                        <div className="item-desc">{item.description}</div>
                      </td>
                      <td>
                        <span className="category-tag">{item.category}</span>
                      </td>
                      <td className="price-cell">₹{item.price.toFixed(2)}</td>
                      <td>
                        <div className="action-btns">
                          <button className="edit-btn" onClick={() => handleEdit(item)}>Edit</button>
                          <button className="delete-btn" onClick={() => setItemToDelete(item.id)}>Delete</button>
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
          <div className="modal-content">
            <h2>{editingItem ? "Edit Food Item" : "Add Food Item"}</h2>
            <form onSubmit={handleSave}>
              <div className="form-group">
                <label>Name</label>
                <input type="text" required value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} placeholder="e.g. Neon Pepperoni Pizza" />
              </div>
              <div className="form-group">
                <label>Category</label>
                <select value={formData.category} onChange={(e) => setFormData({...formData, category: e.target.value})}>
                  {CATEGORIES.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Price (₹)</label>
                <input type="number" step="0.01" required value={formData.price} onChange={(e) => setFormData({...formData, price: e.target.value})} placeholder="e.g. 249" />
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea rows="3" value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} placeholder="Short description of the item..."></textarea>
              </div>
              <div className="form-group">
                <label>Image URL</label>
                <input type="url" required value={formData.image} onChange={(e) => setFormData({...formData, image: e.target.value})} placeholder="https://..." />
              </div>
              <div className="modal-actions">
                <button type="button" className="cancel-btn" onClick={() => setIsModalOpen(false)}>Cancel</button>
                <button type="submit" className="save-btn">Save Item</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {itemToDelete && (
        <div className="modal-overlay">
          <div className="confirm-dialog">
            <h3>Confirm Deletion</h3>
            <p>Are you sure you want to remove this food item from the menu?</p>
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

export default AdminFood;