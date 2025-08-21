import { useLocation, Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";
import { selectAuthUser } from "../store/auth/slice";

const ProtectedRoute = () => {
  const token = useSelector(selectAuthUser);
  const location = useLocation();

  // const canAccess = location.pathname == "/dashboard" ? true : true;

  return token ? (
    <Outlet />
  ) : (
    <Navigate to="/" state={{ from: location }} replace />
  );
};
export default ProtectedRoute;
