import React, { useEffect, useState } from "react";
import { Box, Divider, IconButton } from "@chakra-ui/react";
import { MdClose } from "react-icons/md";
import { useDispatch, useSelector } from "react-redux";
import { selectSidebar, toggleSidebar } from "../store/theme/slice";
import SidebarLogo from "../components/sidebar/SidebarLogo";
import SidebarNavParent from "../components/sidebar/SidebarNavParent";
import { sidebarMenu } from "../config/menu";
import { selectAuthUser } from "../store/auth/slice";

const Sidebar = () => {
  const dispatch = useDispatch();
  const sidebar = useSelector(selectSidebar);
  const user = useSelector(selectAuthUser);

  const [menuItems, setMenuItems] = useState<any[]>([]);

  useEffect(() => {
    setMenuItems(sidebarMenu);
  }, [user]);

  const closeSidebar = () => {
    dispatch(toggleSidebar({}));
  };

  return (
    <Box
      position="fixed"
      top="0"
      bottom="0"
      left="0"
      bg="custom.black"
      color="white"
      boxShadow="md"
      borderRightRadius="20px"
      width={{
        base: sidebar ? "220px" : "0px",
        md: sidebar ? "220px" : "70px",
      }}
      zIndex="1000"
      display={{ base: sidebar ? "block" : "none", md: "block" }}
      maxHeight="100vh"
    >
      <IconButton
        aria-label="Close sidebar"
        icon={<MdClose size="20" />}
        variant="none"
        display={{ base: "block", md: "none" }}
        onClick={closeSidebar}
        position="absolute"
        top="0"
        right="0"
        bg="transparent"
        color="white"
      />
      <SidebarLogo />

      <Divider bg="gray.400" h="1px" mt="1px" mb="20px" />

      {menuItems.map((item, i) => (
        <React.Fragment key={i}>
          <SidebarNavParent {...item} />
        </React.Fragment>
      ))}
    </Box>
  );
};

export default Sidebar;
