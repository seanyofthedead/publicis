import type { PropsWithChildren } from "react";
import { Navigate } from "react-router-dom";

interface Props extends PropsWithChildren {
  isAuthenticated: boolean;
  redirectTo?: string;
}

export function ProtectedRoute({ isAuthenticated, children, redirectTo = "/login" }: Props) {
  if (!isAuthenticated) {
    return <Navigate to={redirectTo} replace />;
  }
  return <>{children}</>;
}
