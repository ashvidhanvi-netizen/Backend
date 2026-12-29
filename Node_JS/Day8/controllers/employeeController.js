import Employee from "../models/Employee.js";


export const createEmployee = async (req, res) => {

    try {

        const employee = await Employee.create(req.body);

        res.status(201).json({
            success: true,
            message: "Employee Created Successfully",
            data: employee
        });

    }
    catch (error) {

        res.status(400).json({
            success: false,
            message: error.message
        });

    }

};