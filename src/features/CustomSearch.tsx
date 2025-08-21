import { Icon, Input, InputGroup, InputLeftAddon } from "@chakra-ui/react";
import { BiSearch } from "react-icons/bi";

const CustomSearch = ({ ...rest }: any) => {
  return (
    <InputGroup maxW="250px" bg="white" boxShadow="md" borderRadius="md">
      <InputLeftAddon bg="white" pointerEvents="none">
        <Icon as={BiSearch} color="gray.500" />
      </InputLeftAddon>
      <Input
        {...rest}
        type="text"
        placeholder="Search..."
        _focus={{ outline: "none" }}
      />
    </InputGroup>
  );
};

export default CustomSearch;
