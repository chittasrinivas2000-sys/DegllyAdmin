import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface Employee {
    name: string;
    phone: string;
    email: string;
    doj: string;
    dob: string;
    position: string;
}

interface EmployeeState {
    employees: Employee[];
}

const initialState: EmployeeState = {
    employees: [],
};

const employeeSlice = createSlice({
    name: "employee",
    initialState,
    reducers: {
        setEmployees: (state, action: PayloadAction<Employee[]>) => {
            state.employees = action.payload;
        },

        addEmployee: (state, action: PayloadAction<Employee>) => {
            state.employees.push(action.payload);
        },

        updateEmployee: (
            state,
            action: PayloadAction<{ index: number; data: Employee }>
        ) => {
            state.employees[action.payload.index] = action.payload.data;
        },

        removeEmployee: (state, action: PayloadAction<number>) => {
            state.employees.splice(action.payload, 1);
        },
    },
});

export const { setEmployees, addEmployee, updateEmployee, removeEmployee } =
    employeeSlice.actions;

export default employeeSlice.reducer;