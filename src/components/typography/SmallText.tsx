import { Text, TextProps } from "@chakra-ui/react";
import { ReactNode } from "react";

interface SmallTextProps extends TextProps {
  children: ReactNode;
}

const SmallText = ({ children, ...props }: SmallTextProps) => {
  return (
    <Text
      fontSize="12px"
      letterSpacing="1px"
      lineHeight="20px"
      color="custom.primary"
      fontFamily="chillax"
      {...props}
    >
      {children}
    </Text>
  );
};

export default SmallText;
