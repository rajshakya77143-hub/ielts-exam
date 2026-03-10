import mongoose, { Schema } from "mongoose";

interface ITopic {
    examId: mongoose.Types.ObjectId;
    section: "listening" | "reading" | "writing" | "speaking";
    title?: string;
    note?: string;
    topic: string;
    imageUrl?: string;
    audioUrl?: string
}

const topicSchema = new Schema<ITopic>({
    examId: {
        type: Schema.Types.ObjectId,
        ref: "Exam",
        required: true
    },
    title: String,
    note: String,
    topic: {
        type: String,
        required: true,
        trim: true
    },
    section: {
        type: String,
        enum: ["listening", "reading", "writing", "speaking"],
        required: true
    },
    imageUrl: {
        type: String,
        default: null
    },
    audioUrl: String,
}, { timestamps: true })

export default mongoose.model<ITopic>("Topic", topicSchema);