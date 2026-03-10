import { Request, Response } from "express";
import questionModel from "./question.model";
import mongoose from "mongoose";

export const questionCreate = async (req: Request, res: Response) => {
    try {

        const question = await questionModel.create(req.body);
        res.status(201).json({ success: true, message: "Question created successfully", data: question });
    }
    catch (error) {
        res.status(500).json({ success: false, message: "Failed to create question",error });
    }
}

// export const getQuestionBySection = async (req: Request, res: Response) => {
//     try {
//         const { section } = req.params;

//         const question = await questionModel.find({ section });
//         res.status(200).json({
//             success: true,
//             message: "Fetch question successfully",
//             data: question
//         })
//     }
//     catch (error) {
//         res.status(500).json({ success: false, message: "Failed to fetch question by section" })
//     }
// }


export const getQuestion = async (req: Request, res: Response) => {
    try {
        const { examId, section } = req.query;
        if (!examId) {
            return res.status(400).json({
                success: false,
                message: "exam id required"
            });
        }

        const filter: any = {
            examId: new mongoose.Types.ObjectId(examId as string) // ⭐ FIX
        };

        if (section) {
            filter.section = section;
        }
        const question = await questionModel
            .find(filter)
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            message: "Fetch questions successfully",
            data: question
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Failed to fetch questions"
        });
    }
};