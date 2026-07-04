import mongoose, { Schema, Document } from "mongoose";

interface Feedback extends Document {
  user_id: mongoose.Types.ObjectId;
  content: string;
  created_at: Date;
}

const FeedbackSchema: Schema = new Schema({
  user_id: { type: mongoose.Types.ObjectId, ref: 'User ', required: true },
  content: { type: String, required: true },
  created_at: { type: Date, default: Date.now }
}, { collection: "feedbacks", timestamps: true });

export default mongoose.models.Feedback || mongoose.model<Feedback>("Feedback", FeedbackSchema);