import mongoose from "mongoose";

const employeeSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true,
        trim: true
    },

    department: {
        type: String,
        required: true
    },

    salary: {
        type: Number,
        required: true,
        min: 0
    },

    skills: {
        type: [String],
        required: true
    },

    employmentStatus: {
        type: String,
        enum: ["Active", "Inactive", "Resigned"],
        default: "Active"
    }

}, { timestamps: true });

const Employee = mongoose.model("Employee", employeeSchema);

export default Employee;