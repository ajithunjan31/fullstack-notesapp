import express from "express";
import "dotenv/config";
import connectDB from "./config/db.js";
import noteRouter from "./routes/noteRoute.js"
import authRouter from "./routes/authRoute.js"
import cookieParser from "cookie-parser";
import cors from "cors";

const app = express();
const PORT = process.env.PORT;

app.use(express.json());
app.use(cookieParser());
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}))

app.use("/api/notes", noteRouter);
app.use("/api/notes/auth", authRouter);


connectDB();

app.listen(PORT, () => {
  console.log(`Server started at http://localhost:${PORT}`)
})
