import express from "express"
import cors from "cors"
import "dotenv/config"

import connectDB from "../db/index.js"
import routerController from "../Routes/useRoutes.js"

const app = express()
const PORT = process.env.PORT || 3001;

app.use(
    cors({
        origin: "http://localhost:5173",
})
)
app.use(express.json())
app.use(express.urlencoded({ extended: false}))

app.use("/api/note", routerController)

const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

startServer();