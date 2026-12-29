import Student from "../models/Student.js";

export const createStudent = async (req, res) => {

    try {

        const student = await Student.create(req.body);

        res.status(201).json({
            success: true,
            message: "Student Created Successfully",
            data: student
        });

    }
    catch (error) {

        res.status(400).json({
            success: false,
            message: error.message
        });

    }

};