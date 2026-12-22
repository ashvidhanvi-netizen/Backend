import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';

dotenv.config();

const app = express();

app.use(express.json());


let students = [
    {
        id: 1,
        name: "Ashvi",
        course: "MERN Stack"
    },
    {
        id: 2,
        name: "Priya",
        course: "Python"
    },
    {
        id: 3,
        name: "Rahul",
        course: "Java"
    }
];


app.get('/students', (req, res) => {
    res.json(students);
});



app.get('/students/:id', (req, res) => {

    const id = Number(req.params.id);

    const student = students.find((s) => s.id === id);

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    res.json(student);
});



app.post('/students', (req, res) => {

    const { name, age, course } = req.body;

    if (!name || !age || !course) {
        return res.status(400).json({
            message: "Please provide name, age and course"
        });
    }

    const newStudent = {
        id: students.length + 1,
        name,
        age,
        course
    };

    students.push(newStudent);

    res.status(201).json({
        message: "Student created successfully",
        student: newStudent
    });

});



const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});