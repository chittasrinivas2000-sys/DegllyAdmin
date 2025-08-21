import { Flex, Text } from "@chakra-ui/react";

interface PageHeadingProps {
  title: string;
}

const PageHeading = ({ title }: PageHeadingProps) => {
  return (
    <>
      <Flex>
        <Text fontSize={{ base: "xl", md: "2xl" }} fontWeight="500">
          {title}
        </Text>
      </Flex>
    </>
  );
};

export default PageHeading;
