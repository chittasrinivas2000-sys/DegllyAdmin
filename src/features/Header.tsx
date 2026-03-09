import { useRef, useState } from "react";
import {
  Avatar,
  Box,
  Button,
  Flex,
  Icon,
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
  Text,
  AlertDialog,
  AlertDialogOverlay,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogBody,
  AlertDialogFooter,
  useToast,
} from "@chakra-ui/react";
import { MdMenu, MdOutlineLogout, MdPassword } from "react-icons/md";
import { useDispatch, useSelector } from "react-redux";
import { logOut, selectAuthUser } from "../store/auth/slice";
import { toggleSidebar } from "../store/theme/slice";
import { Link, useNavigate } from "react-router-dom";
import { TOAST_SUCCESS } from "../config/toastSettings";
import { BiLockOpen } from "react-icons/bi";

const Header = () => {
  const dispatch = useDispatch();
  const user = useSelector(selectAuthUser);
  const navigate = useNavigate();
  const toast = useToast();
  const [isLogoutDialogOpen, setIsLogoutDialogOpen] = useState(false);

  const cancelRef = useRef<HTMLButtonElement>(null);

  const handleLogout = () => {
    dispatch(logOut({}));
    navigate("/");
    setIsLogoutDialogOpen(false);
    toast({
      title: "Logout successfully!",
      ...TOAST_SUCCESS,
    });
  };

  const toggleSidebarState = () => {
    dispatch(toggleSidebar({}));
  };

  return (
    <Box alignItems="center" paddingX="20px" bg="white">
      <Flex justify="space-between" align="center">
        <Button bg="transparent" onClick={toggleSidebarState} >
          <Icon role="button" height="30px" width="30px" as={MdMenu} />
        </Button>

        <Box bg="gray.100" paddingX="20px" paddingY="14px">
          <Menu>
            <MenuButton w="fit-content" justifyContent="center">
              <Flex gap="8px" align="center" justifyContent="center">
                <Avatar
                  backgroundColor={"custom.lightGray"}
                  name={user?.name}
                  src={user?.profile}
                  boxSize="32px"
                />
                <Box>
                  <Text fontSize="13px" as="b">
                    {user?.name}
                  </Text>
                  <Text textAlign="left" fontSize="12px">
                    {user?.role}
                  </Text>
                </Box>
              </Flex>
            </MenuButton>
            <MenuList>
              {/* <MenuItem>
                <Flex gap="10px" alignItems="center">
                  <Link to={"profile"}>
                    <Icon as={CgProfile} /> <span>View Profile</span>
                  </Link>
                </Flex>
              </MenuItem> */}
              <MenuItem>
                <Flex gap="10px" alignItems="center">
                  <Link to={"forgot-password"}>
                    <Icon as={BiLockOpen} /> <span>Forgot Password</span>
                  </Link>
                </Flex>
                {/* <Flex gap="10px" alignItems="center">
                  <Link to={"profile"}>
                    <Icon as={CgProfile} /> <span>View Profile</span>
                  </Link>
                </Flex> */}
              </MenuItem>
              <MenuItem>
                <Flex gap="10px" alignItems="center">
                  <Link to={"change-password"}>
                    <Icon as={MdPassword} /> <span>Change Password</span>
                  </Link>
                </Flex>
              </MenuItem>
              <MenuItem onClick={() => setIsLogoutDialogOpen(true)}>
                <Flex gap="10px" align="center">
                  <Icon as={MdOutlineLogout} /> <span>Logout</span>
                </Flex>
              </MenuItem>
            </MenuList>
          </Menu>
        </Box>
      </Flex>

      <AlertDialog
        isOpen={isLogoutDialogOpen}
        leastDestructiveRef={cancelRef}
        onClose={() => setIsLogoutDialogOpen(false)}
      >
        <AlertDialogOverlay>
          <AlertDialogContent>
            <AlertDialogHeader fontSize="lg" fontWeight="bold">
              Confirm Logout
            </AlertDialogHeader>

            <AlertDialogBody>Are you sure you want to logout?</AlertDialogBody>

            <AlertDialogFooter>
              <Button
                ref={cancelRef}
                onClick={() => setIsLogoutDialogOpen(false)}
              >
                Cancel
              </Button>
              <Button colorScheme="red" onClick={handleLogout} ml={3}>
                Confirm Logout
              </Button>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialogOverlay>
      </AlertDialog>
    </Box>
  );
};

export default Header;
