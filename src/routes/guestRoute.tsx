import { useLocation, Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";
import { selectAuthUser } from "../store/auth/slice";

const GuestRoute = () => {
  const token = useSelector(selectAuthUser);
  const location = useLocation();

  return !token ? (
    <Outlet />
  ) : (
    <Navigate to="/about" state={{ from: location }} replace />
  );
};
export default GuestRoute;
