import {
  Table,
  TableContainer,
  Tbody,
  Td,
  Th,
  Thead,
  Tr,
} from "@chakra-ui/react";
import { DatatableProps } from "../../types/datatable";
import TableRow from "./TableRow";

interface DatatablePropsWithClick extends DatatableProps {
  onRowClick?: (id: string) => void;
}

const Datatable = ({
  thead,
  data,
  tbody,
  onRowClick,
}: DatatablePropsWithClick) => {
  const handleRowClick = (id: string) => {
    if (onRowClick) {
      onRowClick(id);
    }
  };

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
            <Tr
              key={i}
              onClick={() => handleRowClick(item.id)}
              cursor={onRowClick ? "pointer" : "default"}
            >
              {tbody.map((tb, j) => (
                <Td key={j} isNumeric={tb.isNumeric}>
                  <TableRow
                    id={item.id}
                    value={item[tb.key]}
                    {...tb}
                    currentPage={data?.page}
                  />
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
