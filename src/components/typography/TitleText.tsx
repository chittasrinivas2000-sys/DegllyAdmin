import { Text, TextProps } from "@chakra-ui/react";
import { ReactNode } from "react";

interface TTextProps extends TextProps {
  children: ReactNode;
}

const TText = ({ children, ...props }: TTextProps) => {
  return (
    <Text
      fontSize={{ base: 14, md: 18, lg: 20 }}
      fontWeight={600}
      fontFamily="chillax"
      {...props}
    >
      {children}
    </Text>
  );
};

export default TText;
