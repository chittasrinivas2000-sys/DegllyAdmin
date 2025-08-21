import { Text, TextProps } from "@chakra-ui/react";
import { ReactNode } from "react";

interface DTextProps extends TextProps {
  children: ReactNode;
}

const DText = ({ children, ...props }: DTextProps) => {
  return (
    <Text
      fontSize={{ base: 28, md: 36 }}
      fontWeight={800}
      color="custom.primary"
      fontFamily="bespokestencil"
      {...props}
    >
      {children}
    </Text>
  );
};

export default DText;
