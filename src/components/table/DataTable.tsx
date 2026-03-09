import {
  Table,
  TableContainer,
  Tbody,
  Td,
  Th,
  Thead,
  Tr,
  IconButton,
} from "@chakra-ui/react";
import { DatatableProps } from "../../types/datatable";
import { MdEdit, MdDelete } from "react-icons/md";

interface DatatablePropsWithActions extends DatatableProps {
  onEdit?: (index: number) => void;
  onDelete?: (index: number) => void;
}

const Datatable = ({
  thead,
  data,
  tbody,
  onEdit,
  onDelete,
}: DatatablePropsWithActions) => {
  return (
    <TableContainer borderRadius="10px">
      <Table variant="simple">
        <Thead>
          <Tr>
            {thead.map((th, i) => (
              <Th key={i} isNumeric={th.isNumeric}>
                {th.name}
              </Th>
            ))}
          </Tr>
        </Thead>
        <Tbody>
          {data?.results?.map((item: any, i: number) => (
            <Tr key={i}>
              {tbody.map((tb, j) => (
                <Td key={j} isNumeric={tb.isNumeric}>
                  {tb.type === "actions" ? (
                    <>
                      <IconButton
                        aria-label="Edit"
                        icon={<MdEdit />}
                        mr={2}
                        onClick={(e) => {
                          e.stopPropagation();
                          onEdit && onEdit(i);
                        }}
                      />
                      <IconButton
                        aria-label="Delete"
                        icon={<MdDelete />}
                        colorScheme="red"
                        onClick={(e) => {
                          e.stopPropagation();
                          onDelete && onDelete(i);
                        }}
                      />
                    </>
                  ) : (
                    item[tb.key]
                  )}
                </Td>
              ))}
            </Tr>
          ))}
        </Tbody>
      </Table>
    </TableContainer>
  );
};

export default Datatable;