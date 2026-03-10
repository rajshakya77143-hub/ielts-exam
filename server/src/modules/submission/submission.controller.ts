import { Request, Response } from "express";
import questionSubmissionModel from "./submission.model";

export const saveAnswer = async (req: Request, res: Response) => {
    try {
        const { studentId, examId, topicId, questionId, answer } = req.body;

        if (!studentId || !examId || !topicId || !questionId || !answer) {
            res.status(400).json({ success: false, message: "Required fields missing" });
        }
        const submission = await questionSubmissionModel.findOneAndUpdate(
            { studentId, questionId },
            { studentId, examId, topicId, questionId, answer },
            { new: true, upsert: true }
        );

        res.status(200).json({ success: true, message: "Answer saved successfully", data: submission });
    }
    catch (error) {
        res.status(500).json({ success: false, message: "failed to save answer", error });
    }
}