import Student from "../models/studentModel.js";


export const createStudent = async (req, res) => {
    try {
        const student = await Student.create(req.body);

        res.status(201).json({
            message: "Student Created Successfully",
            student
        });
    }
    catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};


export const getStudents = async (req, res) => {
    try {
        const students = await Student.find();

        res.status(200).json(students);
    }
    catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};



export const updateStudent = async (req, res) => {
    try {
        const student = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!student) {
            return res.status(404).json({
                message: "Student Not Found"
            });
        }

        res.status(200).json({
            message: "Student Updated Successfully",
            student
        });
    }
    catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};


export const deleteStudent = async (req, res) => {
    try {
        const student = await Student.findByIdAndDelete(req.params.id);

        if (!student) {
            return res.status(404).json({
                message: "Student Not Found"
            });
        }

        res.status(200).json({
            message: "Student Deleted Successfully"
        });
    }
    catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};