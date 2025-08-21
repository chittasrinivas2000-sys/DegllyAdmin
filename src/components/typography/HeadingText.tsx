import { Text, TextProps } from "@chakra-ui/react";
import { ReactNode } from "react";

interface HTextProps extends TextProps {
  children: ReactNode;
}

const HText = ({ children, ...props }: HTextProps) => {
  return (
    <Text
      fontSize={{ base: 24, md: 28, lg: 32 }}
      fontWeight={{ base: 700, md: 600, lg: 700 }}
      fontFamily="chillax"
      {...props}
    >
      {children}
    </Text>
  );
};

export default HText;
