import { Text, TextProps } from "@chakra-ui/react";
import { ReactNode } from "react";

interface LTextProps extends TextProps {
  children: ReactNode;
}

const LText = ({ children, ...props }: LTextProps) => {
  return (
    <Text
      fontSize={{ base: 12, md: 14, lg: 16 }}
      fontWeight={600}
      fontFamily="chillax"
      color="white"
      {...props}
    >
      {children}
    </Text>
  );
};

export default LText;
