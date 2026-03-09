import { TBodyProps } from "../../types/datatable";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Box, Flex, Select } from "@chakra-ui/react";
import { useSelector, useDispatch } from "react-redux";
import Datacard from "../../components/table/DataCard";
import Datatable from "../../components/table/DataTable";
import DText from "../../components/typography/DisplayText";
import PrimaryButton from "../../components/buttons/PrimaryButton";
import Pagination from "../../components/table/Pagination";
import { State, AppDispatch } from "../../store";
import { removeEmployee } from "../../store/employee/employeeSlice";


const Employee = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch<AppDispatch>();

    const employees = useSelector(
        (state: State) => state.persistedReducer.employee.employees
    );

    const [positionFilter, setPositionFilter] = useState<string>("All");
    const [currentOffset, setCurrentOffset] = useState(0);



    const filteredEmployees =
        positionFilter === "All"
            ? employees
            : employees.filter((emp) => emp.position === positionFilter);


    const handleDelete = (filteredIndex: number) => {
        const employeeToDelete = filteredEmployees[filteredIndex];

        const actualIndex = employees.findIndex(
            (emp) =>
                emp.name === employeeToDelete.name &&
                emp.email === employeeToDelete.email
        );

        if (actualIndex !== -1) {
            dispatch(removeEmployee(actualIndex));
        }
    };

    const handleEdit = (filteredIndex: number) => {
        const employeeToEdit = filteredEmployees[filteredIndex];

        const actualIndex = employees.findIndex(
            (emp) =>
                emp.name === employeeToEdit.name &&
                emp.email === employeeToEdit.email
        );

        if (actualIndex !== -1) {
            navigate(`/employees/edit/${actualIndex}`);
        }
    };

    const tbody: TBodyProps[] = [
        { key: "name", name: "Employee Name", type: "default" },
        { key: "phone", name: "Phone", type: "default" },
        { key: "email", name: "Email", type: "default" },
        { key: "doj", name: "Date Of Joining", type: "default" },
        { key: "dob", name: "DOB", type: "default" },
        { key: "position", name: "Position", type: "default" },
        {
            key: "actions",
            name: "Actions",
            type: "actions",
            actions: ["edit", "delete"],
            isNumeric: true,
        },
    ];

    const data = {
        results: filteredEmployees,
        page: 1,
        limit: 10,
        totalPages: 1,
        totalResults: filteredEmployees.length,
    };

    const handlePageChange = (page: number) => setCurrentOffset(page - 1);

    const cardBody = (
        <Datatable
            tbody={tbody}
            thead={tbody}
            data={data}
            onEdit={handleEdit}
            onDelete={handleDelete}
        />
    );

    const cardFooter = (
        <Box mt="20px">
            <Pagination
                totalPages={data?.totalPages}
                currentPage={currentOffset + 1}
                onPageChange={handlePageChange}
            />
        </Box>
    );

    const uniquePositions = [
        "All",
        ...Array.from(new Set(employees.map((e) => e.position))),
    ];

    return (
        <Box paddingX="24px" py="20px">
            <Flex align="center" justify="space-between" mb="20px">
                <DText color="custom.primary" fontSize="36px">
                    Employee List
                </DText>

                <PrimaryButton onClick={() => navigate("/employees/add")} w="150px">
                    Add Employee
                </PrimaryButton>
            </Flex>

            <Box mb="20px" w="200px">
                <Select
                    value={positionFilter}
                    onChange={(e) => setPositionFilter(e.target.value)}
                    borderColor="custom.black"
                    borderRadius="10px"
                >
                    {uniquePositions.map((pos, i) => (
                        <option key={i} value={pos}>
                            {pos}
                        </option>
                    ))}
                </Select>
            </Box>

            <Datacard body={cardBody} footer={cardFooter} />
        </Box>
    );
};

export default Employee;