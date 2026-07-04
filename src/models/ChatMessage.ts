import mongoose, { Schema, Document } from "mongoose";

interface ChatMessage extends Document {
  sender_id: mongoose.Types.ObjectId;
  receiver_id: mongoose.Types.ObjectId;
  message: string;
  timestamp: Date;
}

const ChatMessageSchema: Schema = new Schema({
  sender_id: { type: mongoose.Types.ObjectId, ref: 'User  ', required: true },
  receiver_id: { type: mongoose.Types.ObjectId, ref: 'User  ', required: true },
  message: { type: String, required: true },
  timestamp: { type: Date, default: Date.now }
}, { collection: "chatMessages", timestamps: true });

export default mongoose.models.ChatMessage || mongoose.model<ChatMessage>("ChatMessage", ChatMessageSchema);