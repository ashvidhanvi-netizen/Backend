import express from "express";

import {
    createStudent,
    getStudents,
    updateStudent,
    deleteStudent
} from "../controllers/studentController.js";

const router = express.Router();

router.post("/add", createStudent);

router.get("/read", getStudents);

router.put("/update/:id", updateStudent);

router.delete("/delete/:id", deleteStudent);

export default router;