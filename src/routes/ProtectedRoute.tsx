import { Navigate } from "react-router-dom";
import { AUTH_KEY } from "../slices/auth/authSlice";
const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const token = sessionStorage.getItem(AUTH_KEY);

  return token ? <>{children}</> : <Navigate to="/" replace />;
};

export default ProtectedRoute;
