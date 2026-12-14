import React from "react";
import { Navigate, Outlet } from "react-router-dom";

export default function ProtectedRoute() {
  const user = localStorage.getItem("eliteUser");

  // Agar user logged-in nahi hai, to seedha /login par bhejein
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Agar logged-in hai, to website ke pages dikhayein
  return <Outlet />;
}