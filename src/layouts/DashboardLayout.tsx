import { Box } from "@chakra-ui/react";
import { useSelector } from "react-redux";
import { Outlet } from "react-router-dom";
import Header from "../features/Header";
import { selectSidebar } from "../store/theme/slice";
import Sidebar from "../features/Sidebar";

const DashboardLayout = () => {
  const sidebar = useSelector(selectSidebar);

  return (
    <Box id="d-root" position="relative">
      <Sidebar />

      <Box
        ml={{
          base: 0,
          md: sidebar ? "220px" : "70px",
        }}
      >
        <Header />
        <Box className="content">
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
};

export default DashboardLayout;
