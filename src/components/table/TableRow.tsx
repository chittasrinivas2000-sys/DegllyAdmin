import { Image, Tag, Text } from "@chakra-ui/react";
import { DataTableAction, TBodyTypes } from "../../types/datatable";
import { removeHtmlTags, roundToDecimal } from "../../config/commonHelper";
import TableActions from "./TableAction";

interface TableRowProps {
  type?: TBodyTypes;
  value: any;
  actions?: DataTableAction[];
  id?: string;
  currentPage?: number;
}

const imgBase = import.meta.env.VITE_IMAGE_BASE;

const TableRow = ({ type, value, actions, id, currentPage }: TableRowProps) => {
  return (
    <>
      {/* Default */}
      {(type == "default" || !type) && (
        <Text
          whiteSpace="nowrap"
          fontSize={{ base: "12px", md: "14px", lg: "16px" }}
          maxW="250px"
          isTruncated
        >
          {value}
        </Text>
      )}

      {type == "boolean" && (
        <>
          {value == "visible" ? (
            <Tag colorScheme={"green"}>Visible</Tag>
          ) : (
            <Tag colorScheme={"red"}>Hidden</Tag>
          )}
        </>
      )}

      {type == "description" && (
        <Text
          whiteSpace="nowrap"
          fontSize={{ base: "12px", md: "14px", lg: "16px" }}
          maxW="280px"
          isTruncated
        >
          {removeHtmlTags(value)}
        </Text>
      )}

      {(type == "date" || !type) && value && (
        <>{new Date(value).toDateString()}</>
      )}

      {/* trim */}
      {type == "trim" && <>{value.replace(/(.{20})..+/, "$1...")}</>}

      {/* email */}
      {type == "email" && <>{value}</>}

      {/* Image */}
      {type == "image" && (
        <>
          <Image
            bg="black"
            src={`${imgBase}${value}`}
            fallbackSrc="https://placehold.jp/E2E8F0/ffffff/150x150.png?text=%20"
            boxSize={{ base: "40px", md: "60px" }}
            objectFit="cover"
            borderRadius={10}
            minW={{ base: "40px", md: "60px" }}
          />
        </>
      )}

      {type == "actions" && (
        <TableActions actions={actions} id={id} currentPage={currentPage} />
      )}

      {(type == "decimal" || !type) && <>{roundToDecimal(value)} </>}
    </>
  );
};

export default TableRow;
