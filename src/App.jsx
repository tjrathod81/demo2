import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import Home from "./Home";
import Signup from "./Signup";
import Login from "./Login";
import Profile from "./Profile";
import CreateTask from "./CreateTask";
import ManageTask from "./ManageTask";
import SearchTask from "./SearchTask";

function App() {
  // Initialize user from localStorage, default to null
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const isLoggedIn = !!user;

  // Sync user state with localStorage
  useEffect(() => {
    if (user) localStorage.setItem("user", JSON.stringify(user));
    else localStorage.removeItem("user");
  }, [user]);

  return (
    <Router>
      <Routes>
        {/* Homepage */}
        <Route path="/" element={<Home user={user} />} />

        {/* Signup */}
        <Route
          path="/signup"
          element={isLoggedIn ? <Navigate to="/" /> : <Signup onLogin={setUser} />}
        />

        {/* Login */}
        <Route
          path="/login"
          element={isLoggedIn ? <Navigate to="/" /> : <Login onLogin={setUser} />}
        />

        {/* Task pages */}
        <Route
          path="/create"
          element={isLoggedIn ? <CreateTask /> : <Navigate to="/" />}
        />
        <Route
          path="/manage"
          element={isLoggedIn ? <ManageTask /> : <Navigate to="/" />}
        />
        <Route
          path="/search"
          element={isLoggedIn ? <SearchTask /> : <Navigate to="/" />}
        />
        <Route
          path="/profile"
          element={isLoggedIn ? <Profile /> : <Navigate to="/" />}
        />

        {/* Catch-all */}
        <Route path="*" element={<h2>Page Not Found</h2>} />
      </Routes>
    </Router>
  );
}

export default App