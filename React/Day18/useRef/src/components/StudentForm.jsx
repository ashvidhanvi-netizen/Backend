import React, { useRef, useState, useEffect } from 'react';

const StudentForm = () => {

    const nameRef = useRef();
    const emailRef = useRef();
    const ageRef = useRef();

    const [students, setStudents] = useState([]);

    useEffect(() => {
        nameRef.current.focus();
    }, []);

    const addStudent = () => {

        const newStudent = {
            name: nameRef.current.value,
            email: emailRef.current.value,
            age: ageRef.current.value
        };

        setStudents([...students, newStudent]);

        nameRef.current.value = "";
        emailRef.current.value = "";
        ageRef.current.value = "";

        nameRef.current.focus();
    };

    return (
        <div className="p-8">

            <h1 className="text-2xl font-bold mb-5">
                Student Form
            </h1>

            <input ref={nameRef} type="text" placeholder="Enter Name" className="border p-2 m-2" />

            <input ref={emailRef} type="email" placeholder="Enter Email" className="border p-2 m-2" />

            <input ref={ageRef} type="number" placeholder="Enter Age" className="border p-2 m-2" />

            <button onClick={addStudent} className="bg-blue-500 text-white p-2 rounded">
                Add
            </button>

            <h2 className="text-xl font-bold mt-5">Student Details</h2>

            {students.map((student, index) => (
                <div key={index} className="border p-3 m-2">

                    <p>Name: {student.name}</p>
                    <p>Email: {student.email}</p>
                    <p>Age: {student.age}</p>

                </div>
            ))}

        </div>
    );
};

export default StudentForm;