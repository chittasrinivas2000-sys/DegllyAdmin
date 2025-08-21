import { Flex, Text } from "@chakra-ui/react";
import PrimaryButton from "../buttons/PrimaryButton";

const Pagination = ({
  totalPages,
  currentPage,
  onPageChange,
}: {
  totalPages: number;
  currentPage: number;
  onPageChange: (page: number) => void;
}) => {
  const getPageNumbers = () => {
    const pages: number[] = [];
    if (currentPage > 2) pages.push(1);
    if (currentPage > 3) pages.push(-1);
    if (currentPage > 1) pages.push(currentPage - 1);
    pages.push(currentPage);
    if (currentPage < totalPages) pages.push(currentPage + 1);
    if (currentPage < totalPages - 2) pages.push(-1);
    if (currentPage < totalPages - 1) pages.push(totalPages);
    return pages;
  };

  return (
    <Flex alignItems="center" gap="5px">
      {getPageNumbers().map((page, index) => {
        if (page === -1) {
          return (
            <Text key={`ellipsis-${index}`} fontSize="20px">
              ...
            </Text>
          );
        }
        return (
          <PrimaryButton
            key={page}
            onClick={() => onPageChange(page)}
            borderRadius="full"
            bg={currentPage === page ? "custom.primary" : "transparent"}
            color={currentPage === page ? "black" : "custom.black"}
            _hover={{ bg: currentPage === page ? "orange.400" : "gray.100" }}
            border={currentPage === page ? "none" : "1px solid"}
            borderColor="custom.black"
            width="40px"
            fontSize="18px"
            fontWeight={600}
            height="40px"
          >
            {page}
          </PrimaryButton>
        );
      })}
    </Flex>
  );
};

export default Pagination;
