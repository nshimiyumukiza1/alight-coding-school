import { Navigate, Outlet } from "react-router";

const ProtectedRoute = ({ allowedRoles }) => {
  const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
  const isAuthenticated = localStorage.getItem("token") !== null;

  const hasRequiredRole = loggedInUser && allowedRoles.includes(loggedInUser.role);
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  } else if (!hasRequiredRole) {
    return <Navigate to="/home" replace />;
  }
  
  return <Outlet />;
};

const PublicRoute = () => {
  return <Outlet />;
};

export { ProtectedRoute, PublicRoute };
