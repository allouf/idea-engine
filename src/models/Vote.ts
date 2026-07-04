import mongoose, { Schema, Document } from "mongoose";

interface Vote extends Document {
  poll_id: mongoose.Types.ObjectId;
  user_id: mongoose.Types.ObjectId;
  selected_option: string;
  created_at: Date;
}

const VoteSchema: Schema = new Schema({
  poll_id: { type: mongoose.Types.ObjectId, ref: 'Poll', required: true },
  user_id: { type: mongoose.Types.ObjectId, ref: 'User  ', required: true },
  selected_option: { type: String, required : true },
  created_at: { type: Date, default: Date.now }
}, { collection: "votes", timestamps: true });

export default mongoose.models.Vote || mongoose.model<Vote>("Vote", VoteSchema);