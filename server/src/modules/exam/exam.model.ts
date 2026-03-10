import mongoose, { Document, Schema } from "mongoose";

export interface ISection {
    name: string,
    duration: number
}

export interface IExam extends Document {
    title: string;
    duration: number;
    sections: ISection[],
    isActive: boolean;
}

const examSchema = new Schema<IExam>({
    title: {
        type: String,
        required: true,
        trim: true
    },
    duration: {
        type: Number,
        required: true
    },
    sections: [
        {
            name: {
                type: String,
                required: true
            },
            duration: {
                type: Number,
                required: true,
                min: 0
            }
        }
    ],
    isActive: {
        type: Boolean,
        default: false
    }
}, { timestamps: true });

examSchema.pre("save", async function () {
    const totalSectionTime =this.sections.reduce((acc,item)=>acc+item.duration,0);
       

    if (totalSectionTime > this.duration) {
        throw new Error("Section time cannot exceed total exam duration");
    }
});

export default mongoose.model<IExam>("Exam", examSchema);