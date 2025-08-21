import { Box, Flex, Icon } from "@chakra-ui/react";
import { useState } from "react";
import { useSelector } from "react-redux";
import { Link, useLocation } from "react-router-dom";
import { selectSidebar } from "../../store/theme/slice";
import { SidebarNavChildProps } from "./SidebarNavChild";
import BText from "../typography/BodyText";

interface SidebarNavParentProps {
  name: string;
  icon: any;
  link?: string;
  isHome?: boolean;
  child?: SidebarNavChildProps[];
  subMenu: any;
}

const SidebarNavParent = ({
  name,
  icon,
  link,
  isHome,
  subMenu,
}: SidebarNavParentProps) => {
  const sidebar = useSelector(selectSidebar);
  const location = useLocation();
  // const isActive = Boolean(
  //   (location.pathname.includes(link + "") && !isHome) ||
  //     (isHome && location.pathname === link)
  // );
  const isActive = Boolean(
    (link && location.pathname.startsWith(link)) ||
      (isHome && location.pathname === link)
  );
  const [isSubMenuOpen, setIsSubMenuOpen] = useState(false);

  const toggleSubMenu = () => {
    setIsSubMenuOpen(!isSubMenuOpen);
  };

  const renderSubmenu = () => {
    if (!subMenu) return null;

    return (
      <Box paddingLeft={sidebar ? "40px" : "32px"}>
        <Box
          onClick={toggleSubMenu}
          cursor="pointer"
          marginBottom="5px"
          marginLeft="-8px"
        >
          {/* <Icon
            as={isSubMenuOpen ? ChevronUpIcon : ChevronDownIcon}
            boxSize="12px"
          /> */}
        </Box>

        {isSubMenuOpen &&
          subMenu.map((subItem: any, index: number) => (
            <SidebarNavParent key={index} {...subItem} />
          ))}
      </Box>
    );
  };

  const itemToRender = (
    <Flex
      backgroundColor={isActive ? "custom.primary" : "transparent"}
      color={isActive ? "black" : "white"}
      align={"center"}
      gap="20px"
      paddingX={"24px"}
      paddingY="10px"
    >
      <Icon
        height={sidebar ? "18px" : "22px"}
        width={sidebar ? "18px" : "22px"}
        as={icon}
      ></Icon>{" "}
      <BText display={sidebar ? "block" : "none"}>{name}</BText>
    </Flex>
  );

  return (
    <>
      {link ? (
        <Link to={link}>
          {itemToRender}
          {renderSubmenu()}
        </Link>
      ) : (
        <Box role="button" onClick={toggleSubMenu}>
          {itemToRender}
          {renderSubmenu()}
        </Box>
      )}
    </>
    // <>
    //   {link ? (
    //     <Link to={link}>{itemToRender}</Link>
    //   ) : (
    //     <Box role="button" onClick={() => {}}>
    //       {itemToRender}
    //     </Box>
    //   )}
    // </>
  );
};

export default SidebarNavParent;
