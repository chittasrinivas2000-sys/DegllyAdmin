import { useEffect } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { Box, Flex, useToast } from "@chakra-ui/react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";

import InputField from "../../components/form/InputField";
import PrimaryButton from "../../components/buttons/PrimaryButton";
import DText from "../../components/typography/DisplayText";

import { State, AppDispatch } from "../../store";
import { addEmployee, updateEmployee } from "../../store/employee/employeeSlice";

interface FormValues {
    name: string;
    phone: string;
    email: string;
    doj: string;
    dob: string;
    position: string;
}

const EmployeeForm = () => {
    const { id } = useParams<{ id: string }>();

    const dispatch = useDispatch<AppDispatch>();
    const toast = useToast();
    const navigate = useNavigate();

    const employees = useSelector(
        (state: State) => state.persistedReducer.employee.employees
    );

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<FormValues>();

    useEffect(() => {
        if (id) {
            const employee = employees[Number(id)];

            if (employee) {
                reset(employee);
            }
        }
    }, [id, employees, reset]);

    const onSubmit: SubmitHandler<FormValues> = async (data) => {
        try {
            if (id) {
                dispatch(
                    updateEmployee({
                        index: Number(id),
                        data,
                    })
                );

                toast({
                    title: "Employee updated successfully!",
                    status: "success",
                });
            } else {
                dispatch(addEmployee(data));

                toast({
                    title: "Employee added successfully!",
                    status: "success",
                });
            }

            navigate("/employees");
        } catch (error) {
            toast({
                title: "Error submitting form",
                status: "error",
            });
        }
    };

    return (
        <Box as="form" w="100%" p="20px" onSubmit={handleSubmit(onSubmit)}>
            <DText>{id ? "Edit Employee" : "Add Employee"}</DText>

            <Flex flexDir="column" w="100%" gap="20px" mt="20px">

                <InputField
                    name="name"
                    label="Employee Name"
                    placeholder="Enter Employee Name"
                    register={register("name", { required: "Name is required" })}
                    error={errors.name}
                    color="black"
                    border="1px black solid"
                />

                <InputField
                    name="phone"
                    label="Phone Number"
                    placeholder="Enter Phone Number"
                    register={register("phone", { required: "Phone is required" })}
                    error={errors.phone}
                    color="black"
                    border="1px black solid"
                />

                <InputField
                    name="email"
                    label="Email"
                    placeholder="Enter Email"
                    register={register("email", { required: "Email is required" })}
                    error={errors.email}
                    color="black"
                    border="1px black solid"
                />

                <InputField
                    name="doj"
                    label="Date of Joining"
                    type="date"
                    register={register("doj", { required: "Joining date is required" })}
                    error={errors.doj}
                    color="black"
                    border="1px black solid"
                />

                <InputField
                    name="dob"
                    label="Date of Birth"
                    type="date"
                    register={register("dob", { required: "DOB is required" })}
                    error={errors.dob}
                    color="black"
                    border="1px black solid"
                />

                <InputField
                    name="position"
                    label="Position"
                    placeholder="Enter Position"
                    register={register("position", { required: "Position is required" })}
                    error={errors.position}
                    color="black"
                    border="1px black solid"
                />

            </Flex>

            <Flex justifyContent="end" mt="25px">
                <PrimaryButton type="submit">Submit</PrimaryButton>
            </Flex>
        </Box>
    );
};

export default EmployeeForm;