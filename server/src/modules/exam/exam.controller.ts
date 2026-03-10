import { Request, Response } from "express";
import { createExamService } from "./exam.service";
import examModel from "./exam.model";

export const createExam = async (req: Request, res: Response) => {
    try {
        const { isActive } = req.body;
        if (isActive) {
              await examModel.updateMany(
                { isActive: true },
                { $set: { isActive: false } }
            );
        }
        const exam = await createExamService(req.body);
        res.status(201).json({ success: true, message: "Exam created successfully", data: exam })
    }
    catch (error) {
        res.status(500).json({ success: false, message: "Failed to create exam" })
    }
}

export const getAllExam = async (req: Request, res: Response) => {
    try {
        const exam = await examModel.find().sort({ created: -1 });
        res.status(200).json({ success: true, message: "Fetch exams successfully", data: exam });
    }
    catch (error) {
        res.status(500).json({ success: false, message: "Failed to fetch exams" });
    }
}

export const getActiveExam = async (req: Request, res: Response) => {
    try {
        const exam = await examModel.findOne({ isActive: true });
        if (!exam) {
            return res.status(400).json({ success: false, message: "Not found active exam" })
        }
        res.status(200).json({ success: true, message: "Fetch active exam successfully", data: exam });
    }
    catch (error) {
        res.status(500).json({ success: false, message: "Failed to fetch active exam" });
    }
}