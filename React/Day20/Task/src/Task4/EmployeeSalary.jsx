import React, { useState, useEffect, useRef } from 'react'

const EmployeeSalary = () => {

    const nameRef = useRef()

    const departmentRef = useRef()

    const salaryRef = useRef()


    const [employees, setEmployees] = useState([])

    const [editIndex, setEditIndex] = useState(null)

    useEffect(() => {

        const savedEmployees = JSON.parse(localStorage.getItem("employees"))

        if (savedEmployees) {

            setEmployees(savedEmployees)

        }

        nameRef.current.focus()

    }, [])

    useEffect(() => {

        localStorage.setItem("employees", JSON.stringify(employees))

    }, [employees])


   
    const addEmployee = () => {

        const name = nameRef.current.value

        const department = departmentRef.current.value

        const salary = salaryRef.current.value


        if (!name || !department || !salary || Number(salary) <= 0) {

            alert("Please enter valid employee details")

            return

        }


        const newEmployee = {

            name: name,

            department: department,

            salary: Number(salary)

        }


        if (editIndex === null) {

            setEmployees([...employees, newEmployee])

        } else {

            const updatedEmployees = [...employees]

            updatedEmployees[editIndex] = newEmployee

            setEmployees(updatedEmployees)

            setEditIndex(null)

        }


        clearInputs()

    }


  
    const clearInputs = () => {

        nameRef.current.value = ""

        departmentRef.current.value = ""

        salaryRef.current.value = ""

        nameRef.current.focus()

    }


    const editEmployee = (index) => {

        const employee = employees[index]

        nameRef.current.value = employee.name

        departmentRef.current.value = employee.department

        salaryRef.current.value = employee.salary

        setEditIndex(index)

        nameRef.current.focus()

    }


    const deleteEmployee = (index) => {

        const updatedEmployees = employees.filter((employee, i) => i !== index)

        setEmployees(updatedEmployees)

        if (editIndex === index) {

            setEditIndex(null)

            clearInputs()

        } else if (editIndex !== null && index < editIndex) {

            setEditIndex(editIndex - 1)

        }

    }


    const filteredEmployees = employees.filter((employee) => employee.salary > 25000)


    
    const totalSalary = employees.reduce((total, employee) => {

        return total + employee.salary

    }, 0)


    return (

        <div className="container">

            <h1>Employee Salary Management</h1>


           

            <div className="form">

                <input
                    type="text"
                    placeholder="Enter Employee Name"
                    ref={nameRef}
                />

                <input
                    type="text"
                    placeholder="Enter Department"
                    ref={departmentRef}
                />

                <input
                    type="number"
                    placeholder="Enter Salary"
                    ref={salaryRef}
                />


                <button onClick={addEmployee}>

                    {editIndex === null ? "Add Employee" : "Update Employee"}

                </button>

            </div>


            <h3>Total Employees: {employees.length}</h3>

            <h3>Total Salary: ₹{totalSalary}</h3>


            <h2>All Employees</h2>

            <table>

                <thead>

                    <tr>

                        <th>Name</th>

                        <th>Department</th>

                        <th>Salary</th>

                        <th>Actions</th>

                    </tr>

                </thead>


                <tbody>

                    {employees.map((employee, index) => (

                        <tr key={index}>

                            <td>{employee.name}</td>

                            <td>{employee.department}</td>

                            <td>₹{employee.salary}</td>

                            <td>

                                <button onClick={() => editEmployee(index)}>
                                    Edit
                                </button>

                                <button onClick={() => deleteEmployee(index)}>
                                    Delete
                                </button>

                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>


           

            <h2>Employees Earning Above ₹25,000</h2>

            <table>

                <thead>

                    <tr>

                        <th>Name</th>

                        <th>Department</th>

                        <th>Salary</th>

                    </tr>

                </thead>


                <tbody>

                    {filteredEmployees.map((employee, index) => (

                        <tr key={index}>

                            <td>{employee.name}</td>

                            <td>{employee.department}</td>

                            <td>₹{employee.salary}</td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>

    )

}

export default EmployeeSalary