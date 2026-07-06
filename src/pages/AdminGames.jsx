import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { DEFAULT_GAME_DB } from "./GamePage";
import "./AdminGames.css";

function AdminGames() {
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

  const [games, setGames] = useState({});
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [itemToDelete, setItemToDelete] = useState(null);
  const [formData, setFormData] = useState({
    id: "", title: "", genre: "", description: "", cost: "", players: "", howToPlay: "", features: "", proTip: "", popularGames: "", images: ""
  });

  useEffect(() => {
    // Always load from the updated hardcoded DB
    setGames(DEFAULT_GAME_DB);
    localStorage.setItem("gameDB", JSON.stringify(DEFAULT_GAME_DB));
  }, []);

  const saveGames = (newGames) => {
    // Grab existing titles to correctly process edits and deletions
    const oldDbTitles = Object.values(games).map(g => g.title);

    setGames(newGames);
    localStorage.setItem("gameDB", JSON.stringify(newGames));
    
    // Sync the game catalog titles to the active gameZones so they appear in bookings and the dashboard
    const existingZones = JSON.parse(localStorage.getItem("gameZones")) || [];
    const newTitles = Object.values(newGames).map(g => g.title);
    const customZones = existingZones.filter(z => !oldDbTitles.includes(z)); // Keep any purely custom zones made in AddSession
    const combinedZones = [...new Set([...newTitles, ...customZones])];
    localStorage.setItem("gameZones", JSON.stringify(combinedZones));
  };

  const handleAdd = () => {
    setEditingId(null);
    setFormData({ id: "", title: "", genre: "", description: "", cost: "", players: "", howToPlay: "", features: "", proTip: "", popularGames: "", images: "" });
    setIsModalOpen(true);
  };

  const handleEdit = (gameId, game) => {
    setEditingId(gameId);
    setFormData({
      id: gameId,
      title: game.title,
      genre: game.genre,
      description: game.description,
      cost: game.cost,
      players: game.players,
      howToPlay: game.howToPlay,
      features: game.features.join("\n"),
      proTip: game.proTip,
      popularGames: game.popularGames.join("\n"),
      images: game.images.join("\n")
    });
    setIsModalOpen(true);
  };

  const confirmDelete = () => {
    if (!itemToDelete) return;
    const newGames = { ...games };
    delete newGames[itemToDelete];
    saveGames(newGames);
    setItemToDelete(null);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!formData.id || !formData.title) return;
    
    const newGames = { ...games };
    
    // If editing and ID changed, remove old ID
    if (editingId && editingId !== formData.id) {
      delete newGames[editingId];
    }
    
    newGames[formData.id] = {
      title: formData.title,
      genre: formData.genre,
      description: formData.description,
      cost: formData.cost,
      players: formData.players,
      howToPlay: formData.howToPlay,
      features: formData.features.split("\n").filter(i => i.trim() !== ""),
      proTip: formData.proTip,
      popularGames: formData.popularGames.split("\n").filter(i => i.trim() !== ""),
      images: formData.images.split("\n").filter(i => i.trim() !== "")
    };
    
    saveGames(newGames);
    setIsModalOpen(false);
  };

  return (
    <>
      <Navbar toggleSidebar={toggleSidebar} />
      <div className="page-layout">
        <Sidebar isOpen={isSidebarOpen} />
        <main className="admin-games-page container admin-panel main-content">
          <div className="admin-card">
            <span className="eyebrow">Games Editor</span>
            <div className="admin-games-header">
              <h2>Manage Game Zones</h2>
              <button className="add-game-btn" onClick={handleAdd}>+ Add New Game</button>
            </div>
            <p>Update lounge zones, hardware features, and pricing details displayed to players.</p>

            <div className="table-responsive">
              <table className="admin-games-table">
                <thead>
                  <tr>
                    <th>Image</th>
                    <th>Zone Title</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {Object.entries(games).map(([id, game]) => (
                    <tr key={id}>
                      <td>
                        <div className="game-img-cell">
                          <img src={game.images[0]} alt={game.title} onError={(e) => e.currentTarget.src = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=150&q=60"} />
                        </div>
                      </td>
                      <td>
                        <strong>{game.title}</strong>
                        <div className="item-desc">{game.genre}</div>
                      </td>
                      <td>
                        <div className="action-btns">
                          <button className="edit-btn" onClick={() => handleEdit(id, game)}>Edit</button>
                          <button className="delete-btn" onClick={() => setItemToDelete(id)}>Delete</button>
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
          <div className="modal-content large-modal">
            <h2>{editingId ? "Edit Game Zone" : "Add Game Zone"}</h2>
            <form onSubmit={handleSave}>
              <div className="form-grid">
                <div className="form-group">
                  <label>URL Slug (ID)</label>
                  <input type="text" required value={formData.id} onChange={(e) => setFormData({...formData, id: e.target.value.toLowerCase().replace(/\s+/g, '-')})} placeholder="e.g. ps5-arena" />
                </div>
                <div className="form-group">
                  <label>Title</label>
                  <input type="text" required value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} placeholder="e.g. PS5 Arena" />
                </div>
                <div className="form-group">
                  <label>Genre / Category</label>
                  <input type="text" required value={formData.genre} onChange={(e) => setFormData({...formData, genre: e.target.value})} placeholder="e.g. Console Gaming" />
                </div>
                <div className="form-group">
                  <label>Pricing / Cost</label>
                  <input type="text" required value={formData.cost} onChange={(e) => setFormData({...formData, cost: e.target.value})} placeholder="e.g. ₹299 / Hour" />
                </div>
                <div className="form-group">
                  <label>Player Capacity</label>
                  <input type="text" required value={formData.players} onChange={(e) => setFormData({...formData, players: e.target.value})} placeholder="e.g. 1 - 4 Players" />
                </div>
                <div className="form-group full-width">
                  <label>Description</label>
                  <textarea rows="3" required value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} placeholder="Short description of the game zone..."></textarea>
                </div>
                <div className="form-group full-width">
                  <label>How to Play</label>
                  <textarea rows="3" required value={formData.howToPlay} onChange={(e) => setFormData({...formData, howToPlay: e.target.value})} placeholder="Instructions for players..."></textarea>
                </div>
                <div className="form-group full-width">
                  <label>Pro Tip</label>
                  <textarea rows="2" value={formData.proTip} onChange={(e) => setFormData({...formData, proTip: e.target.value})} placeholder="A cool tip for the players..."></textarea>
                </div>
                <div className="form-group">
                  <label>Features (One per line)</label>
                  <textarea rows="4" required value={formData.features} onChange={(e) => setFormData({...formData, features: e.target.value})} placeholder="Feature 1&#10;Feature 2"></textarea>
                </div>
                <div className="form-group">
                  <label>Popular Games (One per line)</label>
                  <textarea rows="4" required value={formData.popularGames} onChange={(e) => setFormData({...formData, popularGames: e.target.value})} placeholder="Game 1&#10;Game 2"></textarea>
                </div>
                <div className="form-group full-width">
                  <label>Images (One URL per line)</label>
                  <textarea rows="3" required value={formData.images} onChange={(e) => setFormData({...formData, images: e.target.value})} placeholder="https://image1.jpg&#10;https://image2.jpg"></textarea>
                </div>
              </div>
              <div className="modal-actions">
                <button type="button" className="cancel-btn" onClick={() => setIsModalOpen(false)}>Cancel</button>
                <button type="submit" className="save-btn">Save Game</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {itemToDelete && (
        <div className="modal-overlay">
          <div className="confirm-dialog">
            <h3>Confirm Deletion</h3>
            <p>Are you sure you want to remove this game zone?</p>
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

export default AdminGames;