import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true
    },

    age: {
        type: Number,
        required: true,
        min: 1
    },

    course: {
        type: String,
        required: true
    },

    skills: {
        type: [String],
        required: true
    },

    admissionDate: {
        type: Date,
        default: Date.now
    }

}, { timestamps: true });

const Student = mongoose.model("Student", studentSchema);

export default Student;