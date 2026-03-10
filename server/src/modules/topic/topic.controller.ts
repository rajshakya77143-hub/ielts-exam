import { Request, Response } from "express";
import topicModel from "./topic.model";
import mongoose from "mongoose";

export const createTopic = async (req: Request, res: Response) => {
    try {
        const imageUrl = req.file
            ? `/uploads/${req.file.filename}`
            : null;
        const params = { ...req.body, imageUrl }
        const data = await topicModel.create(params);
        res.status(201).json({ success: true, message: "Create Topic Successfully", data });
    }
    catch (error) {
        res.status(500).json({ success: false, message: "Failed to create topic" })
    }
}

export const getTopic = async (req: Request, res: Response) => {
    try {
        const { examId, section } = req.query;
        const filter: any = {};
        if (examId) {
            filter.examId = new mongoose.Types.ObjectId(examId as string)
        }

        if (section) {
            filter.section = section;
        }

        const topic = await topicModel
            .find(filter)
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            message: "Fetch topic successfully",
            data: topic
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Failed to fetch topic"
        });
    }
};