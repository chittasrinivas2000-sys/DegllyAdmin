import { Button } from "@chakra-ui/react";

const PrimaryButton = ({ children, ...rest }: any) => {
  return (
    <Button
      rounded="full"
      bg="custom.primary"
      color="black"
      fontSize="14px"
      fontFamily="chillax"
      _hover={{ bg: "custom.blue" }}
      letterSpacing="0.5px"
      {...rest}
    >
      {children}
    </Button>
  );
};

export default PrimaryButton;
