import { createBrowserRouter, RouterProvider, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";

import Login from "./pages/Login";
import Home from "./pages/Home";
import BookSession from "./pages/BookSession";
import MyReservations from "./pages/MyReservations";
import AdminUsers from "./pages/AdminUsers";

import ManagerDashboard from "./pages/ManagerDashboard";
import AddSession from "./pages/AddSession";
import ManageReservations from "./pages/ManageReservations";
import GamePage from "./pages/GamePage";
import Tournaments from "./pages/Tournaments";
import Leaderboard from "./pages/Leaderboard";


import ProtectedRoute from "./components/ProtectedRoute";
import PublicRoute from "./components/PublicRoute";
import AdminLogin from "./pages/AdminLogin";
import FoodMenu from "./pages/FoodMenu";
import Cart from "./pages/Cart";
import Offers from "./pages/Offers";
import AdminFood from "./pages/AdminFood";
import UserProfile from "./pages/UserProfile";
import Terms from "./pages/Terms";
import AdminOffers from "./pages/AdminOffers";
import AdminGames from "./pages/AdminGames";
import { CartProvider } from "./components/CartContext.jsx";
import ChatBot from "./components/ChatBot.jsx";



function Root() {
  const [user, setUser] = useState(() => {
    return JSON.parse(localStorage.getItem("user"));
  });

  useEffect(() => {
    const handleUserChange = () => {
      setUser(JSON.parse(localStorage.getItem("user")));
    };
    window.addEventListener('userChange', handleUserChange);
    return () => window.removeEventListener('userChange', handleUserChange);
  }, []);

  if (!user) {
    return <Login />;
  }
  if (user.role === "admin") {
    return <Navigate to="/admin" replace />;
  }
  return <Home />;
}

const router = createBrowserRouter([
 {
  path: "/login",
  element: (
    <PublicRoute>
      <Login />
    </PublicRoute>
  ),
},
  {
  path: "/admin-login",
  element: (
    <PublicRoute>
      <AdminLogin />
    </PublicRoute>
  ),
},
  {
    path: "/",
    element: <Root />,
  },
  {
    path: "/book",
    element: (
      <ProtectedRoute role="user">
        <BookSession />
      </ProtectedRoute>
    ),
  },
  {
    path: "/my",
    element: (
      <ProtectedRoute role="user">
        <MyReservations />
      </ProtectedRoute>
    ),
  },
  {
    path: "/admin",
    element: (
      <ProtectedRoute role="admin">
        <ManagerDashboard />
      </ProtectedRoute>
    ),
  },
  {
    path: "/admin/add",
    element: (
      <ProtectedRoute role="admin">
        <AddSession />
      </ProtectedRoute>
    ),
  },
  {
    path: "/admin/manage",
    element: (
      <ProtectedRoute role="admin">
        <ManageReservations />
      </ProtectedRoute>
    ),
  },
  {
    path: "/admin/offers",
    element: (
      <ProtectedRoute role="admin">
        <AdminOffers />
      </ProtectedRoute>
    ),
  },
  {
    path: "/game/:gameId",
    element: (
      <ProtectedRoute>
        <GamePage />
      </ProtectedRoute>
    ),
  },
  {
    path: "/food",
    element: (
      <ProtectedRoute role="user">
        <FoodMenu />
      </ProtectedRoute>
    ),
  },
  {
    path: "/offers",
    element: (
      <ProtectedRoute role="user">
        <Offers />
      </ProtectedRoute>
    ),
  },
  {
    path: "/cart",
    element: (
      <ProtectedRoute role="user">
        <Cart />
      </ProtectedRoute>
    ),
  },
  {
    path: "/admin/food",
    element: (
      <ProtectedRoute role="admin">
        <AdminFood />
      </ProtectedRoute>
    ),
  },
  {
  path: "/admin/users",
  element: (
    <ProtectedRoute role="admin">
      <AdminUsers />
    </ProtectedRoute>
  ),
},
  {
    path: "/admin/games",
    element: (
      <ProtectedRoute role="admin">
        <AdminGames />
      </ProtectedRoute>
    ),
  },
  {
    path: "/tournaments",
    element: (
      <ProtectedRoute>
        <Tournaments />
      </ProtectedRoute>
    ),
  },
  {
    path: "/profile",
    element: (
      <ProtectedRoute role="user">
        <UserProfile />
      </ProtectedRoute>
    ),
  },
  {
    path: "/terms",
    element: (
      <ProtectedRoute>
        <Terms />
      </ProtectedRoute>
    ),
  },
  {
    path: "/leaderboard",
    element: (
      <ProtectedRoute>
        <Leaderboard />
      </ProtectedRoute>
    ),
  },
]);

function App() {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem("user")));

  useEffect(() => {
    const handleUserChange = () => setUser(JSON.parse(localStorage.getItem("user")));
    window.addEventListener('userChange', handleUserChange);
    return () => window.removeEventListener('userChange', handleUserChange);
  }, []);

  return (
    <CartProvider>
      <style>{`
        .navbar {
          position: sticky !important;
          top: 0;
          z-index: 9999 !important;
        }
        .gaming-sidebar {
          z-index: 9998 !important;
        }
        .modal-overlay {
          z-index: 10000 !important;
          align-items: center !important;
          display: flex !important;
          justify-content: center !important;
        }
        .modal-content, .confirm-dialog {
          margin: auto !important;
          max-height: calc(100vh - 40px) !important;
          overflow-y: auto !important;
        }
      `}</style>
      <RouterProvider router={router} />
      {user && user.role !== 'admin' && <ChatBot />}
    </CartProvider>
  );
}

export default App;
