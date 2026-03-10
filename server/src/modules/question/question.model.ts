import mongoose, { Document, Schema } from "mongoose";

export interface IQuestion extends Document {
    examId: mongoose.Types.ObjectId;
    topic: mongoose.Types.ObjectId;
    section: "listening" | "reading" | "writing" | "speaking";
    type: "mcq" | "fill_blank" | "essay" | "audio";
    name: string;
    instruction?: string;
    description: string;
    options?: string[];
    correctAnswer?: string;
    marks: number;
}

const questionSchema: Schema = new Schema(
    {
        examId: {
            type: Schema.Types.ObjectId,
            ref: "Exam",
            required: true
        },
        topic: {
            type: Schema.Types.ObjectId,
            ref: "Topic",
            required: true
        },
        name: {
            type: String,
        },
        instruction: String,
        section: {
            type: String,
            enum: ["listening", "reading", "writing", "speaking"],
            required: true
        },
        type: {
            type: String,
            enum: ["mcq", "fill_blank", "essay", "audio"],
        },
        description: {
            type: String,
        },
        options: {
            type: [String],
            default: []
        },

        correctAnswer: {
            type: String
        },
        marks: {
            type: Number,
            default: 1
        }
    },
    { timestamps: true }
);

export default mongoose.model<IQuestion>("Question", questionSchema);