export interface Employee {
    id: string
    name: string
    phone: string
    email: string
    dateOfJoining: string
    dob: string
    position: string
}

export interface EmployeeState {
    employees: Employee[]
}