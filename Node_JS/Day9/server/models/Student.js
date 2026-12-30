import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true
    },

    age: {
        type: Number,
        required: true
    },

    course: {
        type: String,
        required: true
    },

    skills: {
        type: [String]
    },

    admissionDate: {
        type: Date,
        default: Date.now
    }

});

const Student = mongoose.model("Student", studentSchema);

export default Student;