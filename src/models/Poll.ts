import mongoose, { Schema, Document } from "mongoose";

interface Poll extends Document {
  question: string;
  options: string[];
  created_by: mongoose.Types.ObjectId;
  created_at: Date;
}

const PollSchema: Schema = new Schema({
  question: { type: String, required: true },
  options: { type: [String], required: true },
  created_by: { type: mongoose.Types.ObjectId, ref: 'User  ', required: true },
  created_at: { type: Date, default: Date.now }
}, { collection: "polls", timestamps: true });

export default mongoose.models.Poll || mongoose.model<Poll>("Poll", PollSchema);