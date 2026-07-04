import mongoose, { Schema, Document } from "mongoose";

interface GroupMessage extends Document {
  group_id: mongoose.Types.ObjectId;
  sender_id: mongoose.Types.ObjectId;
  message: string;
  timestamp: Date;
}

const GroupMessageSchema: Schema = new Schema({
  group_id: { type: mongoose.Types.ObjectId, ref: 'Group', required: true },
  sender_id: { type: mongoose.Types.ObjectId, ref: 'User  ', required: true },
  message: { type: String, required: true },
  timestamp: { type: Date, default: Date.now }
}, { collection: "groupMessages", timestamps: true });

export default mongoose.models.GroupMessage || mongoose.model<GroupMessage>("GroupMessage", GroupMessageSchema);