import fs from "node:fs";

fs.writeFileSync("student.txt", "Name: Arun");

console.log("Original Content:");

console.log(fs.readFileSync("student.txt", "utf-8"));

fs.appendFileSync("student.txt", "\nCourse: MERN");

console.log("Updated Content:");

console.log(fs.readFileSync("student.txt", "utf-8"));

fs.unlinkSync("student.txt");

console.log("File Deleted Successfully!");