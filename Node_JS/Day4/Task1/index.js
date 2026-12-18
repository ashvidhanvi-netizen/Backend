import express from "express"
import dotenv from "dotenv"
import cors from "cors"

import StudentRoutes from './routes/StudentRoutes.js'
import ProductRoutes from './routes/ProductRoutes.js'

dotenv.config ()

const app = express ()

const PORT = process.env.PORT || 3000 

app.use(cors())
app.use(express.json())

app.use("/api/students", StudentRoutes)
app.use("/api/products", ProductRoutes)

app.listen(PORT, () => {
    console.log(`Server Running on http://localhost:${PORT}`)
})