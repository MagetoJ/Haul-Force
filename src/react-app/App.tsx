import { BrowserRouter as Router, Routes, Route } from "react-router";
import { useState, useEffect } from "react";
import HomePage from "@/react-app/pages/Home";
import ClientDashboard from "@/react-app/pages/ClientDashboard";
import DriverDashboard from "@/react-app/pages/DriverDashboard";
import AdminDashboard from "@/react-app/pages/AdminDashboard";
import BookingFlow from "@/react-app/pages/BookingFlow";
import TrackingPage from "@/react-app/pages/TrackingPage";
import LoginPage from "@/react-app/pages/LoginPage";
import ClientRegistration from "@/react-app/pages/ClientRegistration";
import DriverRegistration from "@/react-app/pages/DriverRegistration";
import ProtectedRoute from "@/react-app/components/ProtectedRoute";
import { UserContext } from "@/react-app/hooks/useUser";
import type { User } from "@/shared/types";

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for existing session
    const savedUser = localStorage.getItem('haulforce_user');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (error) {
        console.error('Failed to parse saved user:', error);
        localStorage.removeItem('haulforce_user');
      }
    }
    setLoading(false);
  }, []);

  const updateUser = (newUser: User | null) => {
    setUser(newUser);
    if (newUser) {
      localStorage.setItem('haulforce_user', JSON.stringify(newUser));
    } else {
      localStorage.removeItem('haulforce_user');
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-slate-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600"></div>
        <p className="mt-4 text-slate-600">Loading HaulForce...</p>
      </div>
    );
  }

  return (
    <UserContext.Provider value={{ user, updateUser }}>
      <Router>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register/client" element={<ClientRegistration />} />
          <Route path="/register/driver" element={<DriverRegistration />} />
          <Route path="/client" element={
            <ProtectedRoute allowedRoles={['client']}>
              <ClientDashboard />
            </ProtectedRoute>
          } />
          <Route path="/driver" element={
            <ProtectedRoute allowedRoles={['driver']}>
              <DriverDashboard />
            </ProtectedRoute>
          } />
          <Route path="/admin" element={
            <ProtectedRoute allowedRoles={['admin', 'dispatcher']}>
              <AdminDashboard />
            </ProtectedRoute>
          } />
          <Route path="/book" element={
            <ProtectedRoute allowedRoles={['client']}>
              <BookingFlow />
            </ProtectedRoute>
          } />
          <Route path="/track/:bookingId" element={<TrackingPage />} />
        </Routes>
      </Router>
    </UserContext.Provider>
  );
}
