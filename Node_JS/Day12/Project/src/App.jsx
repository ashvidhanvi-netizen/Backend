import { useState, useEffect } from "react";
import "./App.css";

function App() {

    const API = "http://localhost:5000/api/students";

    const [students, setStudents] = useState([]);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        age: "",
        course: ""
    });

    const [editId, setEditId] = useState(null);


   
    const fetchStudents = async () => {
        try {
            const response = await fetch(API);
            const data = await response.json();

            setStudents(data);
        }
        catch (error) {
            console.log(error);
        }
    };


    useEffect(() => {
        fetchStudents();
    }, []);


   
    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

    };


   
    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const url = editId
                ? `${API}/${editId}`
                : API;

            const method = editId ? "PUT" : "POST";

            const response = await fetch(url, {
                method: method,
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(formData)
            });

            const data = await response.json();

            if (!response.ok) {
                alert(data.message || "Operation Failed");
                return;
            }

            alert(data.message);

            setFormData({
                name: "",
                email: "",
                age: "",
                course: ""
            });

            setEditId(null);

            fetchStudents();

        }
        catch (error) {
            console.log(error);
        }

    };


   
    const handleEdit = (student) => {

        setFormData({
            name: student.name,
            email: student.email,
            age: student.age,
            course: student.course
        });

        setEditId(student._id);

    };


    
    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this student?"
        );

        if (!confirmDelete) return;

        try {

            const response = await fetch(`${API}/${id}`, {
                method: "DELETE"
            });

            const data = await response.json();

            if (!response.ok) {
                alert(data.message);
                return;
            }

            alert(data.message);

            fetchStudents();

        }
        catch (error) {
            console.log(error);
        }

    };


    return (

        <div className="container">

            <h1>Student Management System</h1>

            <div className="form-container">

                <h2>{editId ? "Update Student" : "Add Student"}</h2>

                <form onSubmit={handleSubmit}>

                    <input
                        type="text"
                        name="name"
                        placeholder="Student Name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="email"
                        name="email"
                        placeholder="Email Address"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="number"
                        name="age"
                        placeholder="Age"
                        value={formData.age}
                        onChange={handleChange}
                        min="1"
                        required
                    />

                    <input
                        type="text"
                        name="course"
                        placeholder="Course"
                        value={formData.course}
                        onChange={handleChange}
                        required
                    />

                    <button type="submit">
                        {editId ? "Update Student" : "Add Student"}
                    </button>

                    {editId && (
                        <button
                            type="button"
                            onClick={() => {
                                setEditId(null);
                                setFormData({
                                    name: "",
                                    email: "",
                                    age: "",
                                    course: ""
                                });
                            }}
                        >
                            Cancel
                        </button>
                    )}

                </form>

            </div>


         

            <div className="table-container">

                <h2>Student Details</h2>

                <table>

                    <thead>

                        <tr>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Age</th>
                            <th>Course</th>
                            <th>Actions</th>
                        </tr>

                    </thead>

                    <tbody>

                        {students.map((student) => (

                            <tr key={student._id}>

                                <td>{student.name}</td>
                                <td>{student.email}</td>
                                <td>{student.age}</td>
                                <td>{student.course}</td>

                                <td>

                                    <button onClick={() => handleEdit(student)}>
                                        Edit
                                    </button>

                                    <button onClick={() => handleDelete(student._id)}>
                                        Delete
                                    </button>

                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

                {students.length === 0 && (
                    <p>No Students Found</p>
                )}

            </div>

        </div>

    );

}

export default App;