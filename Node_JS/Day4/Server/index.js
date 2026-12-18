import express from "express";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config()

const app = express()

const PORT = process.env.port || 3000

app.use(cors())
app.use(express.json())
