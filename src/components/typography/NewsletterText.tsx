import { Text, TextProps } from "@chakra-ui/react";
import { ReactNode } from "react";

interface NewsletterTextProps extends TextProps {
  children: ReactNode;
}

const NewsletterText = ({ children, ...props }: NewsletterTextProps) => {
  return (
    <Text
      fontFamily="chillax"
      color="white"
      fontSize={{ base: "36px", md: "45px", lg: "148px" }}
      fontWeight={700}
      {...props}
    >
      {children}
    </Text>
  );
};

export default NewsletterText;
