import express from 'express'

const routes = express.Router()

let students = [
    { id: 1, name: "Ashvi", department: "IT" },
    { id: 2, name: "Priya", department: "CSE" },
    { id: 3, name: "Rahul", department: "ECE" }
]


routes.get('/', (req, res) => {

    res.json(students)

})

routes.post('/', (req, res) => {

    const newStudent = {
        id: students.length + 1,
        name: req.body.name,
        department: req.body.department
    }

    students.push(newStudent)

    res.json({
        message: "Student Added Successfully",
        data: newStudent
    })

})


routes.get('/:id', (req, res) => {

    const id = Number(req.params.id)

    const student = students.find((s) => s.id === id)

    if (student) {
        res.json(student)
    }
    else {
        res.status(404).json({ message: "Student Not Found" })
    }

})

routes.delete('/:id', (req, res) => {

    const id = Number(req.params.id)

    const index = students.findIndex((s) => s.id === id)

    if (index !== -1) {

        students.splice(index, 1)

        res.json({ message: "Student Deleted Successfully" })

    }
    else {
        res.status(404).json({ message: "Student Not Found" })
    }

})

export default routes