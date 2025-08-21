import { useSelector } from "react-redux";
import { selectSidebar } from "../../store/theme/slice";
import { Flex, Image } from "@chakra-ui/react";

const SidebarLogo = () => {
  const sidebar = useSelector(selectSidebar);

  return (
    <>
      {sidebar ? (
        // <Text
        //   fontWeight={"semibold"}
        //   lineHeight="70px"
        //   align={"center"}
        //   fontSize="2xl"
        //   color="#FD4A36"
        // >
        //   Funzzy
        // </Text>
        <Flex justifyContent="center" py="20px" alignItems="center">
          <Image src="/Dlogo.svg" h="55px" w="165px" />
        </Flex>
      ) : (
        // <Flex height="70px" align="center" justify={"center"}>
        //   <Text fontWeight={"semibold"} align={"center"}>
        //     Funzzy
        //   </Text>
        // </Flex>
        <Flex height="65px" align="center" justify={"center"}>
          <Image src="/Dlogo.svg" h="20px" w="45px" />
        </Flex>
      )}
    </>
  );
};

export default SidebarLogo;
