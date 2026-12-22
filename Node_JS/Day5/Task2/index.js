import express from 'express';
import dotenv from 'dotenv';

dotenv.config();

const app = express();


app.use(express.json());



app.post('/students', (req, res) => {

    const { name, age, course } = req.body;

    const student = {
        name: name,
        age: age,
        course: course
    };

    res.status(201).json({
        message: "Student created successfully",
        student: student
    });

});


const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});