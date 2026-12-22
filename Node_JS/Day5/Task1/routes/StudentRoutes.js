import express from 'express';

const routes = express.Router();

let students = [
    {
        id: 1,
        name: "Ashvi",
        course: "MERN Stack"
    },
    {
        id: 2,
        name: "Priya",
        course: "Java"
    },
    {
        id: 3,
        name: "Rahul",
        course: "Python"
    }
];

// TASK 1 - GET All Students
routes.get('/', (req, res) => {
    res.json(students);
});

routes.get('/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const student = students.find(s => s.id === id);

    if (student) {
        res.json(student);
    }
    else {
        res.status(404).json({
            message: "Student not found"
        });
    }
});

routes.post('/', (req, res) => {

    const newStudent = {
        id: students.length + 1,
        name: req.body.name,
        age: req.body.age,
        course: req.body.course
    };

    students.push(newStudent);

    res.status(201).json({
        message: "Student added successfully",
        student: newStudent
    });

});

export default routes;