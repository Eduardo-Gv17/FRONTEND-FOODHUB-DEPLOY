import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Loading from "./Loading";

interface ProtectedRouteProps {
  children: ReactNode;
  requiredRole?: "CLIENTE" | "KIOSKERO" | "ADMIN";
}

export default function ProtectedRoute({
  children,
  requiredRole,
}: ProtectedRouteProps) {
  const { isAuthenticated, loading, user } = useAuth();

  if (loading) {
    return <Loading />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Verificación de Rol
  if (requiredRole && user?.rol !== requiredRole && user?.rol !== "ADMIN") {
    // Si no tiene el rol requerido (y no es admin), lo mandamos al home
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
}
