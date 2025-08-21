import { Text, TextProps } from "@chakra-ui/react";
import { ReactNode } from "react";

interface BTextProps extends TextProps {
  children: ReactNode;
}

const BText = ({ children, ...props }: BTextProps) => {
  return (
    <Text
      fontSize={{ base: 12, md: 14, lg: 16 }}
      fontWeight={400}
      fontFamily="chillax"
      {...props}
    >
      {children}
    </Text>
  );
};

export default BText;
