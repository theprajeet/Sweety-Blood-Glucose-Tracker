import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ProtectedRoute from "./components/ProtectedRoute";
import "./App.css";

function DashboardPlaceholder() {
  const user = JSON.parse(localStorage.getItem("sweety_user") || "{}");

  const handleLogout = () => {
    localStorage.removeItem("sweety_token");
    localStorage.removeItem("sweety_user");
    window.location.href = "/login";
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Welcome, {user.name || "User"}</h1>
      <button onClick={handleLogout}>Log Out</button>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <DashboardPlaceholder />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;