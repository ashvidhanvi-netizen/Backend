import express from "express";
import dotenv from "dotenv";

dotenv.config();

const app = express();

app.get("/", (req, res) => {
    res.send("Welcome to Express Server!");
});

const PORT = process.env.PORT;

app.listen(PORT, () => {
    console.log(`${process.env.APP_NAME} running on port ${PORT}`);
});