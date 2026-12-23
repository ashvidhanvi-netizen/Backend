import { useState, useEffect } from "react";

const App = () => {

    const [students, setStudents] = useState(() => {
        const savedData = localStorage.getItem("students");
        return savedData ? JSON.parse(savedData) : [];
    });

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [age, setAge] = useState("");
    const [course, setCourse] = useState("");

    const [editId, setEditId] = useState(null);

    const [search, setSearch] = useState("");



    useEffect(() => {

        localStorage.setItem("students", JSON.stringify(students));

    }, [students]);


  

    const addStudent = (e) => {

        e.preventDefault();

        if (!name.trim() || !email.trim() || !age || !course.trim()) {
            alert("Please fill all the fields");
            return;
        }

        if (Number(age) <= 0) {
            alert("Please enter a valid age");
            return;
        }

        const newStudent = {

            id: Date.now(),
            name: name,
            email: email,
            age: age,
            course: course

        };

        setStudents([...students, newStudent]);

        clearForm();

    };




    const clearForm = () => {

        setName("");
        setEmail("");
        setAge("");
        setCourse("");
        setEditId(null);

    };


  

    const deleteStudent = (id) => {

        const updatedStudents = students.filter(
            (student) => student.id !== id
        );

        setStudents(updatedStudents);

    };


    

    const editStudent = (student) => {

        setName(student.name);
        setEmail(student.email);
        setAge(student.age);
        setCourse(student.course);

        setEditId(student.id);

    };


   

    const updateStudent = (e) => {

        e.preventDefault();

        if (!name.trim() || !email.trim() || !age || !course.trim()) {
            alert("Please fill all the fields");
            return;
        }

        if (Number(age) <= 0) {
            alert("Please enter a valid age");
            return;
        }

        const updatedStudents = students.map((student) => {

            if (student.id === editId) {

                return {
                    ...student,
                    name: name,
                    email: email,
                    age: age,
                    course: course
                };

            }

            return student;

        });

        setStudents(updatedStudents);

        clearForm();

    };



    const filteredStudents = students.filter((student) =>

        student.name.toLowerCase().includes(search.toLowerCase())

    );


    return (

        <div className="container">

            <h1>Student Management System</h1>

            <h2>{editId ? "Update Student" : "Add Student"}</h2>


            

            <form onSubmit={editId ? updateStudent : addStudent}>

                <input
                    type="text"
                    placeholder="Enter Student Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />

                <input
                    type="email"
                    placeholder="Enter Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <input
                    type="number"
                    placeholder="Enter Age"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                />

                <input
                    type="text"
                    placeholder="Enter Course"
                    value={course}
                    onChange={(e) => setCourse(e.target.value)}
                />

                <button type="submit">

                    {editId ? "Update Student" : "Add Student"}

                </button>

                {editId && (

                    <button type="button" onClick={clearForm}>
                        Cancel
                    </button>

                )}

            </form>


            

            <h2>Student Details</h2>

            <input
                type="text"
                placeholder="Search Student by Name"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />


        

            <h3>Total Students: {students.length}</h3>



            <table>

                <thead>

                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Age</th>
                        <th>Course</th>
                        <th>Action</th>
                    </tr>

                </thead>

                <tbody>

                    {filteredStudents.map((student, index) => (

                        <tr key={student.id}>

                            <td>{index + 1}</td>

                            <td>{student.name}</td>

                            <td>{student.email}</td>

                            <td>{student.age}</td>

                            <td>{student.course}</td>

                            <td>

                                <button onClick={() => editStudent(student)}>
                                    Edit
                                </button>

                                <button onClick={() => deleteStudent(student.id)}>
                                    Delete
                                </button>

                            </td>

                        </tr>

                    ))}

                    {filteredStudents.length === 0 && (

                        <tr>
                            <td colSpan="6">No Students Found</td>
                        </tr>

                    )}

                </tbody>

            </table>

        </div>

    );

};

export default App;