import React, { useState, useEffect, useRef } from 'react';

const StudentManagement = () => {

  
    const nameRef = useRef();
    const emailRef = useRef();
    const ageRef = useRef();
    const courseRef = useRef();


    const [students, setStudents] = useState([]);

    const [editIndex, setEditIndex] = useState(null);


    useEffect(() => {

        const savedStudents = JSON.parse(localStorage.getItem("students"));

        if (savedStudents) {
            setStudents(savedStudents);
        }

        nameRef.current.focus();

    }, []);


    useEffect(() => {

        localStorage.setItem("students", JSON.stringify(students));

    }, [students]);


    
    const addStudent = () => {

        const name = nameRef.current.value;
        const email = emailRef.current.value;
        const age = ageRef.current.value;
        const course = courseRef.current.value;

        if (!name || !email || !age || !course) {
            alert("Please fill all the fields");
            return;
        }

        const newStudent = {
            name: name,
            email: email,
            age: age,
            course: course
        };

        if (editIndex === null) {

            setStudents([...students, newStudent]);

        } else {

            const updatedStudents = [...students];

            updatedStudents[editIndex] = newStudent;

            setStudents(updatedStudents);

            setEditIndex(null);
        }

        clearInputs();

    };


    
    const clearInputs = () => {

        nameRef.current.value = "";
        emailRef.current.value = "";
        ageRef.current.value = "";
        courseRef.current.value = "";

        nameRef.current.focus();

    };


    
    const editStudent = (index) => {

        const student = students[index];

        nameRef.current.value = student.name;
        emailRef.current.value = student.email;
        ageRef.current.value = student.age;
        courseRef.current.value = student.course;

        setEditIndex(index);

        nameRef.current.focus();

    };


    
    const deleteStudent = (index) => {

        const updatedStudents = students.filter((student, i) => i !== index);

        setStudents(updatedStudents);

        if (editIndex === index) {
            setEditIndex(null);
            clearInputs();
        } else if (editIndex !== null && index < editIndex) {
            setEditIndex(editIndex - 1);
        }

    };


    return (

        <div className="container">

            <h1>Student Management System</h1>

            <div className="form">

                <input
                    type="text"
                    placeholder="Enter Name"
                    ref={nameRef}
                />

                <input
                    type="email"
                    placeholder="Enter Email"
                    ref={emailRef}
                />

                <input
                    type="number"
                    placeholder="Enter Age"
                    ref={ageRef}
                />

                <input
                    type="text"
                    placeholder="Enter Course"
                    ref={courseRef}
                />

                <button onClick={addStudent}>
                    {editIndex === null ? "Add Student" : "Update Student"}
                </button>

            </div>


            <h3>Total Students: {students.length}</h3>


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

                    {students.map((student, index) => (

                        <tr key={index}>

                            <td>{student.name}</td>

                            <td>{student.email}</td>

                            <td>{student.age}</td>

                            <td>{student.course}</td>

                            <td>

                                <button onClick={() => editStudent(index)}>
                                    Edit
                                </button>

                                <button onClick={() => deleteStudent(index)}>
                                    Delete
                                </button>

                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>

    );

};

export default StudentManagement;