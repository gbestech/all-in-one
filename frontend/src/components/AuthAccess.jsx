import React from "react";
import { Navigate } from "react-router-dom";
import { useAthentication } from "../auth";

const ProtectedRoute = ({ children }) => {
  const { isAuthorized } = useAthentication();

  if (isAuthorized === null) {
    return <div>Loading...</div>;
  }

  if (
    isAuthorized &&
    (window.location.pathname === "/login" ||
      window.location.pathname === "/register")
  ) {
    return <Navigate to="/" />;
  }

  if (
    !isAuthorized &&
    window.location.pathname !== "/login" &&
    window.location.pathname !== "/register"
  ) {
    return <Navigate to="/login" />;
  }

  return children;
};

export default ProtectedRoute;
