import mongoose, { Document, Schema } from "mongoose";

interface ISubmission extends Document {
  studentId: mongoose.Types.ObjectId;
  examId: mongoose.Types.ObjectId;
  topicId: mongoose.Types.ObjectId;
  questionId: mongoose.Types.ObjectId;
  answer: any;
  isMarkedForReview: boolean;
  timeSpent: number;
}

const submissionSchema = new Schema<ISubmission>(
  {
    studentId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    examId: {
      type: Schema.Types.ObjectId,
      ref: "Exam",
      required: true
    },
    topicId: {
      type: Schema.Types.ObjectId,
      ref: "Topic",
      required: true
    },
    questionId: {
      type: Schema.Types.ObjectId,
      ref: "Question",
      required: true
    },
    answer: {
      type: Schema.Types.Mixed,
      default: null
    },
    isMarkedForReview: {
      type: Boolean,
      default: false
    },
    timeSpent: {
      type: Number,
      default: 0
    }
  },
  { timestamps: true }
);

submissionSchema.index(
  { studentId: 1, examId: 1, questionId: 1 },
  { unique: true }
);

submissionSchema.index({
  studentId: 1,
  examId: 1
});

export default mongoose.model<ISubmission>("Submission", submissionSchema);