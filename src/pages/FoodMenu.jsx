import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { useCart } from "../components/CartContext.jsx";
import "./FoodMenu.css";

const DEFAULT_FOOD_ITEMS = [
  // Fast Food
  { id: 1, category: "Fast Food", name: "Neon Pepperoni Pizza", description: "Classic 10-inch pepperoni pizza baked to crispy perfection.", price: 299, image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=500&q=60" },
  { id: 2, category: "Fast Food", name: "Gamer Burger", description: "Double beef patty with our secret lounge sauce & melted cheese.", price: 249, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=500&q=60" },
  { id: 3, category: "Fast Food", name: "Loadout Fries", description: "Golden crispy french fries with spicy lounge seasoning.", price: 149, image: "https://images.unsplash.com/photo-1576107232684-1279f390859f?auto=format&fit=crop&w=500&q=60" },
  { id: 4, category: "Fast Food", name: "Respawn Nachos", description: "Crispy nachos covered with jalapeños, salsa, and cheese.", price: 199, image: "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?auto=format&fit=crop&w=500&q=60" },
  { id: 5, category: "Fast Food", name: "Chicken Nuggets", description: "10-piece crispy golden chicken nuggets with dip.", price: 179, image: "https://images.unsplash.com/photo-1562967914-01efa7e87832?auto=format&fit=crop&w=500&q=60" },
  { id: 6, category: "Fast Food", name: "Hot Dog", description: "Classic loaded hot dog with mustard, ketchup, and onions.", price: 149, image: "https://images.unsplash.com/photo-1695089028533-c6e9cf1ee3cb?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjd8fGhvdCUyMGRvZ3xlbnwwfHwwfHx8MA%3D%3D"},
  { id: 7, category: "Fast Food", name: "Garlic Bread", description: "Oven-baked buttery garlic bread topped with melted cheese.", price: 129, image: "https://plus.unsplash.com/premium_photo-1711752902734-a36167479983?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Z2FybGljJTIwYnJlYWR8ZW58MHx8MHx8fDA%3D" },
  { id: 8, category: "Fast Food", name: "Cheese Sandwich", description: "Triple-cheese grilled sandwich toasted to perfection.", price: 149, image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y2hlZXNlJTIwc2FuZHdpY2h8ZW58MHx8MHx8fDA%3D" },

  // Snacks
  { id: 9, category: "Snacks", name: "Butter Popcorn", description: "Large bucket of warm, heavily buttered cinema popcorn.", price: 99, image: "https://images.unsplash.com/photo-1682970468815-0db201b7804d?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGJ1dHRlciUyMHBvcGNvcm58ZW58MHx8MHx8fDA%3D" },
  { id: 10, category: "Snacks", name: "Masala Fries", description: "Crinkle-cut fries tossed in our signature spicy masala.", price: 149, image: "https://images.unsplash.com/photo-1661081090290-9b66fd49d882?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fG1hc2FsYSUyMGZyaWVzfGVufDB8fDB8fHww" },
  { id: 11, category: "Snacks", name: "Veg Puff", description: "Flaky, oven-fresh puff pastry filled with spiced vegetables.", price: 39, image: "https://images.unsplash.com/photo-1756137948749-84e73141137b?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fHZlZyUyMHB1ZmZ8ZW58MHx8MHx8fDA%3D" },
  { id: 12, category: "Snacks", name: "Samosa", description: "Two large crispy samosas served with tangy mint chutney.", price: 49, image: "https://media.istockphoto.com/id/2148933061/photo/selective-focus-samosa-spiced-potato-filled-pastry-crispy-savory-popular-indian-snack-with.webp?a=1&b=1&s=612x612&w=0&k=20&c=oGvjgDIBF6mZr_66QT2ZMPeZ2HT9I_sxCuLiZy1mjnM=" },
  { id: 13, category: "Snacks", name: "Momos", description: "Steamed dumplings served with an extra spicy dipping sauce.", price: 149, image: "https://images.unsplash.com/photo-1625220194771-7ebdea0b70b9?auto=format&fit=crop&w=500&q=60" },
  { id: 14, category: "Snacks", name: "Chips Combo", description: "Assortment of premium potato chips with a side of salsa.", price: 99, image: "https://images.unsplash.com/photo-1699666397768-0126340e880a?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y2hpcHMlMjBjb21ib3xlbnwwfHwwfHx8MA%3D%3D"},
  { id: 15, category: "Snacks", name: "Onion Rings", description: "Thick-cut, beer-battered onion rings fried until golden.", price: 129, image: "https://media.istockphoto.com/id/534716619/photo/onion-rings.webp?a=1&b=1&s=612x612&w=0&k=20&c=JAl3aZB31ybml5_1Pr95qD1FHVYWlj7R30T9k-oKAWk=" },
  { id: 16, category: "Snacks", name: "Choco Donut", description: "Glazed donut loaded with rich dark chocolate icing.", price: 89, image: "https://media.istockphoto.com/id/1033037360/photo/donuts-chocolate-glaze-and-sprinkles-wooden-table-blurry-background.webp?a=1&b=1&s=612x612&w=0&k=20&c=9gwdePZjJJcw7m9KOBTNEh24H8hCVuSswa-L_64yjrg=" },

  // Soft Drinks
  { id: 17, category: "Soft Drinks", name: "Coca Cola", description: "Ice cold classic cola served with crushed ice.", price: 49, image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=500&q=60" },
  { id: 18, category: "Soft Drinks", name: "Pepsi", description: "Chilled Pepsi straight from the fountain.", price: 49, image: "https://images.unsplash.com/photo-1629203849820-fdd70d49c38e?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cGVwc2l8ZW58MHx8MHx8fDA%3D" },
  { id: 19, category: "Soft Drinks", name: "Sprite", description: "Crisp, refreshing lemon-lime soda.", price: 49, image: "https://images.unsplash.com/photo-1680404005217-a441afdefe83?q=80&w=1064&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
  { id: 20, category: "Soft Drinks", name: "Fanta", description: "Sweet and bubbly orange-flavored soda.", price: 49, image: "https://images.unsplash.com/photo-1624517452488-04869289c4ca?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZmFudGF8ZW58MHx8MHx8fDA%3D" },
  { id: 21, category: "Soft Drinks", name: "Cold Coffee", description: "Creamy iced coffee to keep your reflexes sharp.", price: 129, image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=500&q=60" },
  { id: 22, category: "Soft Drinks", name: "Chocolate Milkshake", description: "Thick chocolate shake topped with whipped cream.", price: 149, image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=500&q=60" },
  { id: 23, category: "Soft Drinks", name: "Vanilla Milkshake", description: "Classic smooth vanilla bean milkshake.", price: 149, image: "https://images.unsplash.com/photo-1555411093-41f7864ed3a2?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fFZhbmlsbGElMjBNaWxrc2hha2V8ZW58MHx8MHx8fDA%3D"},
  { id: 24, category: "Soft Drinks", name: "Water Bottle", description: "Stay hydrated. 500ml purified spring water.", price: 20, image: "https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&w=500&q=60" },

  // Energy Drinks
  { id: 25, category: "Energy Drinks", name: "Red Bull", description: "Wings for the late-night grind sessions.", price: 125, image: "https://images.unsplash.com/photo-1570526427001-9d80d114054d?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cmVkJTIwYnVsbHxlbnwwfHwwfHx8MA%3D%3D" },
  { id: 26, category: "Energy Drinks", name: "Monster Energy", description: "Unleash the beast with full-throttle energy.", price: 140, image: "https://images.unsplash.com/photo-1622543925917-763c34d1a86e?auto=format&fit=crop&w=500&q=60" },
  { id: 27, category: "Energy Drinks", name: "Sting", description: "Electrifying red energy drink with a sweet kick.", price: 30, image: "https://images.unsplash.com/photo-1637230267426-a3b623b98eda?w=400&h=300&fit=crop&crop=top&q=60&auto=format&ixlib=rb-4.1.0" },
  { id: 28, category: "Energy Drinks", name: "Gatorade", description: "Blue bolt sports drink to replenish your electrolytes.", price: 60, image: "https://images.unsplash.com/photo-1744209375191-889d9fdef3f7?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8R2F0b3JhZGV8ZW58MHx8MHx8fDA%3D" },
  { id: 29, category: "Energy Drinks", name: "Prime Energy", description: "Zero sugar, high performance gamer fuel.", price: 199, image: "https://images.unsplash.com/photo-1757800734989-9f4ebaea477b?q=80&w=1657&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
  { id: 30, category: "Energy Drinks", name: "Black Coffee Shot", description: "Intense double espresso shot for maximum focus.", price: 79, image: "https://images.unsplash.com/photo-1671193239354-4219434331b7?q=80&w=2071&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
  { id: 31, category: "Energy Drinks", name: "Blue Bolt Energy Drink", description: "Fruity, carbonated blue energy potion.", price: 99, image: "https://i.pinimg.com/736x/22/12/c5/2212c58e4b104fde41d3a199308118e4.jpg"},
  { id: 32, category: "Energy Drinks", name: "Gamer Fuel Drink", description: "Signature green glowing house special energy mix.", price: 149,image:"https://imageio.forbes.com/blogs-images/mitchwallace/files/2018/12/MTN-DEW-AMP-Game-Fuel-Charged-Tropical-Strike-1200x1200.jpg?format=jpg&height=900&width=1600&fit=bounds"},

  // Desserts
  { id: 33, category: "Desserts", name: "Chocolate Brownie", description: "Warm, gooey chocolate fudge brownie.", price: 149, image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=500&q=60" },
  { id: 34, category: "Desserts", name: "Ice Cream Sundae", description: "Triple chocolate ice cream with fudge brownie chunks.", price: 179, image: "https://images.unsplash.com/photo-1543255006-d6395b6f1171?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fEljZSUyMENyZWFtJTIwU3VuZGFlfGVufDB8fDB8fHww" },
  { id: 35, category: "Desserts", name: "Belgian Waffle", description: "Crispy waffle loaded with Nutella and maple syrup.", price: 199, image: "https://media.istockphoto.com/id/185266029/photo/waffles-with-fruit-and-maple-syrup-on-a-marble-counter.webp?a=1&b=1&s=612x612&w=0&k=20&c=8WkAr0jZVQgjGfo0ry-RkdU-e8rX7mFMQ3E4Uor29ac=" },
  { id: 36, category: "Desserts", name: "Choco Lava Cake", description: "Molten chocolate cake with a dusting of powdered sugar.", price: 169, image: "https://plus.unsplash.com/premium_photo-1716152282009-3ee413548e46?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fENob2NvJTIwTGF2YSUyMENha2V8ZW58MHx8MHx8fDA%3D" },
  { id: 37, category: "Desserts", name: "Donut Box", description: "Assortment of 4 glazed and frosted donuts.", price: 249, image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=500&q=60" },
  { id: 38, category: "Desserts", name: "Oreo Milk Dessert", description: "Crushed Oreos layered in sweet vanilla cream.", price: 149, image: "https://plus.unsplash.com/premium_photo-1673438009561-be4d0f28621c?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8T3JlbyUyME1pbGslMjBEZXNzZXJ0fGVufDB8fDB8fHww" },
  { id: 39, category: "Desserts", name: "Chocolate Pastry", description: "Decadent dark chocolate layered cake slice.", price: 129, image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=500&q=60" },
  { id: 40, category: "Desserts", name: "Vanilla Ice Cream", description: "Two huge scoops of classic premium vanilla bean.", price: 99, image: "https://plus.unsplash.com/premium_photo-1675279010961-8a6679ff03da?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fFZhbmlsbGElMjBJY2UlMjBDcmVhbSUyMGNvbmV8ZW58MHx8MHx8fDA%3D"}];

const CATEGORIES = ["All", "Fast Food", "Snacks", "Soft Drinks", "Energy Drinks", "Desserts"];

function FoodMenu() {
  const { cartItems, addToCart, updateQuantity, removeFromCart } = useCart();
  const [activeCategory, setActiveCategory] = useState("All");
  const [quantities, setQuantities] = useState({});
  const [foodItems, setFoodItems] = useState([]);

  useEffect(() => {
  fetch("http://localhost:8080/menu-items")
    .then((res) => res.json())
    .then((data) => {
      if (data.length > 0) {
        setFoodItems(data);
      } else {
        setFoodItems(DEFAULT_FOOD_ITEMS);
      }
    })
    .catch((err) => {
      console.error(err);
      setFoodItems(DEFAULT_FOOD_ITEMS);
    });
}, []);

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

  const handleQuantityChange = (itemId, delta) => {
    setQuantities(prev => ({
      ...prev,
      [itemId]: Math.max(1, (prev[itemId] || 1) + delta)
    }));
  };

  const handleAddToCart = (item) => {
    const qty = quantities[item.id] || 1;
    addToCart({ ...item, type: "Food", quantity: qty });
    
    // Reset quantity back to 1 after adding
    setQuantities(prev => ({ ...prev, [item.id]: 1 }));
  };

  const filteredItems = activeCategory === "All" 
    ? foodItems 
    : foodItems.filter(item => item.category === activeCategory);

  return (
    <>
      <Navbar toggleSidebar={toggleSidebar} />
      <div className="page-layout">
        <Sidebar isOpen={isSidebarOpen} />
        <main className="food-menu-page container main-content">
        <header className="food-header">
          <span className="eyebrow">Lounge Menu</span>
          <h1>Food & Drinks</h1>
          <p>Fuel up for your next gaming session. Delivered straight to your setup.</p>
        </header>
        
        <div className="category-filters">
          {CATEGORIES.map(cat => (
            <button 
              key={cat} 
              className={`category-btn ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="food-grid">
          {filteredItems.map((item) => {
            const cartItem = cartItems.find((i) => i.id === item.id && i.type === "Food");

            return (
              <div className="food-card" key={item.id}>
                <div className="food-image-wrapper">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="food-image"
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=500&q=60";
                    }}
                  />
                </div>
                <div className="food-info">
                  <h3>{item.name}</h3>
                  <p>{item.description}</p>
                  <div className="food-footer">
                    <span className="food-price">₹{item.price.toFixed(2)}</span>
                    <div className="action-group">
                      {cartItem ? (
                        <>
                          <div className="quantity-controls">
                            <button onClick={() => {
                              if (cartItem.quantity > 1) {
                                updateQuantity(cartItem.id, "Food", cartItem.quantity - 1);
                              } else {
                                removeFromCart(cartItem.id, "Food");
                              }
                            }}>-</button>
                            <span>{cartItem.quantity}</span>
                            <button onClick={() => updateQuantity(cartItem.id, "Food", cartItem.quantity + 1)}>+</button>
                          </div>
                          <button className="add-to-cart-btn added" style={{ cursor: 'default' }}>
                            ✓ Added
                          </button>
                        </>
                      ) : (
                        <>
                          <div className="quantity-controls">
                            <button onClick={() => handleQuantityChange(item.id, -1)}>-</button>
                            <span>{quantities[item.id] || 1}</span>
                            <button onClick={() => handleQuantityChange(item.id, 1)}>+</button>
                          </div>
                          <button 
                            className="add-to-cart-btn" 
                            onClick={() => handleAddToCart(item)}
                          >
                            Add to Cart
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        </main>
      </div>
    </>
  );
}

export default FoodMenu;