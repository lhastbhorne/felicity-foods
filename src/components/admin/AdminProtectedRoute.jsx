import { Navigate, Outlet, useLocation } from "react-router";
import { useAdminAuth } from "../../context/useAdminAuth";
import LoadingState from "../ui/LoadingState";

export default function AdminProtectedRoute() {
  const { user, isAdmin, loading } = useAdminAuth();
  const location = useLocation();

  if (loading) {
    return <LoadingState message="Verifying admin access..." />;
  }

  if (!user || !isAdmin) {
    return <Navigate to="/admin/login" replace state={{ from: location }} />;
  }

  return <Outlet />;
}
