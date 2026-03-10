import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import authRoutes from "./modules/auth/auth.routes";
import questionRoutes from "./modules/question/question.routes";
import examRoute from "./modules/exam/exam.routes";
import topicRoute from "./modules/topic/topic.routes";
import submissionRoute from "./modules/submission/submission.routes";
import path from "path";

const app = express();

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));

app.use(express.json());
app.use(cookieParser());

app.use("/api", authRoutes);
app.use("/api", questionRoutes);
app.use("/api", examRoute);
app.use("/api", topicRoute);
app.use("/api", submissionRoute);
app.use("/uploads", express.static(path.join(__dirname, "../uploads")));
app.get("/", (req, res) => {
    res.send("ielts exap app running")
})

export default app;