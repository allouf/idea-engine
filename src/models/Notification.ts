import mongoose, { Schema, Document } from "mongoose";

interface Notification extends Document {
  user_id: mongoose.Types.ObjectId;
  message: string;
  is_read: boolean;
  created_at: Date;
}

const NotificationSchema: Schema = new Schema({
  user_id: { type: mongoose.Types.ObjectId, ref: 'User ', required: true },
  message: { type: String, required: true },
  is_read: { type: Boolean, default: false },
  created_at: { type: Date, default: Date.now }
}, { collection: "notifications", timestamps: true });

export default mongoose.models.Notification || mongoose.model<Notification>("Notification", NotificationSchema);