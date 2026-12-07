import { useMemo, useState } from "react";
import EmployeeListing from "./EmployeeListing";

const EmployeeFetching = () => {

    const [employees] = useState([
        { id: 1, name: "Ashwin", department: "IT", salary: 30000 },
        { id: 2, name: "Priya", department: "HR", salary: 25000 },
        { id: 3, name: "Rahul", department: "IT", salary: 40000 },
        { id: 4, name: "Divya", department: "Finance", salary: 35000 },
        { id: 5, name: "Karthik", department: "HR", salary: 28000 },
        { id: 6, name: "Sneha", department: "IT", salary: 45000 },
        { id: 7, name: "Arun", department: "Finance", salary: 32000 },
        { id: 8, name: "Meena", department: "Marketing", salary: 27000 },
        { id: 9, name: "Vijay", department: "Marketing", salary: 38000 },
        { id: 10, name: "Anitha", department: "Finance", salary: 42000 }
    ]);

    const [search, setSearch] = useState("");
    const [department, setDepartment] = useState("All");
    const [sort, setSort] = useState("");
    const [theme, setTheme] = useState(false);

    const searchProcess = useMemo(() => {

        const copy = [...employees];

        return copy
            .filter((e) =>
                e.name.toLowerCase().includes(search.toLowerCase())
            )
            .filter((e) =>
                department === "All" || e.department === department
            )
            .sort((a, b) => {

                if (sort === "low") {
                    return a.salary - b.salary;
                }

                if (sort === "high") {
                    return b.salary - a.salary;
                }

                return 0;

            });

    }, [employees, search, department, sort]);

    const totalSalary = useMemo(() => {

        return searchProcess.reduce((total, e) => {
            return total + e.salary;
        }, 0);

    }, [searchProcess]);

    return (
        <div style={{
            backgroundColor: theme ? "black" : "white",
            color: theme ? "white" : "black"
        }}>

            <h1>Employee Management</h1>

            <button onClick={() => setTheme(!theme)}>
                Change Theme
            </button>

            <br /><br />

            <input
                type="text"
                placeholder="Search Employee"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            <br /><br />

            <select
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
            >
                <option value="All">All Departments</option>
                <option value="IT">IT</option>
                <option value="HR">HR</option>
                <option value="Finance">Finance</option>
                <option value="Marketing">Marketing</option>
            </select>

            <br /><br />

            <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
            >
                <option value="">Default Salary</option>
                <option value="low">Low to High</option>
                <option value="high">High to Low</option>
            </select>

            <h3>Total Employees: {searchProcess.length}</h3>

            <h3>Total Salary: {totalSalary}</h3>

            <EmployeeListing products={searchProcess} />

        </div>
    );
};

export default EmployeeFetching;