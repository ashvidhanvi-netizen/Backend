import Student from "../models/Student.js";

export const createStudent = async (req, res) => {
    try {

        const student = await Student.create(req.body);

        res.status(201).json({
            message: "Student Added Successfully",
            data: student
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};


export const getStudents = async (req, res) => {
    try {

        const students = await Student.find();

        res.status(200).json({
            message: "Students Retrieved Successfully",
            data: students
        });

    } catch (error) {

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
            { new: true }
        );

        res.status(200).json({
            message: "Student Updated Successfully",
            data: student
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};


export const deleteStudent = async (req, res) => {
    try {

        const student = await Student.findByIdAndDelete(req.params.id);

        res.status(200).json({
            message: "Student Deleted Successfully",
            data: student
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};