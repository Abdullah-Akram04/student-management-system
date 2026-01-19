import React, { useContext } from 'react';
import { BrowserRouter, Routes, Route, Link, Navigate } from 'react-router-dom';
import Login from './components/Login';
import RegisterAdmin from './components/RegisterAdmin';
import AdminDashboard from './components/AdminDashboard';
import StudentDashboard from './components/StudentDashboard';
import { AuthContext } from './context/AuthContext';

function App() {
  const { user, logout } = useContext(AuthContext);

  return (
    <BrowserRouter>
      <nav className="navbar navbar-expand-lg navbar-light bg-light px-3">
        <Link className="navbar-brand" to="/">Dashboard</Link>
        <div className="ms-auto">
          {user ? (
            <>
              <span className="me-2">Hello, {user.name} ({user.role})</span>
              <button className="btn btn-outline-secondary btn-sm" onClick={logout}>Logout</button>
            </>
          ) : (
            <Link className="btn btn-primary btn-sm" to="/login">Login</Link>
          )}
        </div>
      </nav>

      <div className="container py-4">
        <Routes>
          <Route path="/" element={user ? (user.role==='admin' ? <AdminDashboard/> : <StudentDashboard/>) : <Navigate to="/login" />} />
          <Route path="/login" element={<Login/>} />
          <Route path="/register-admin" element={<RegisterAdmin/>} />
          <Route path="*" element={<div>Not found</div>} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
