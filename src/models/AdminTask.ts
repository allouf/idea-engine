import mongoose, { Schema, Document } from "mongoose";

interface AdminTask extends Document {
  task_description: string;
  type_id: mongoose.Types.ObjectId;
  points_reward: number;
  is_active: boolean;
  media_link?: string;
  required_action?: string;
  task_parameters?: any; // Define a more specific type if needed
}

const AdminTaskSchema: Schema = new Schema({
  task_description: { type: String, required: true },
  type_id: { type: mongoose.Types.ObjectId, ref: 'TaskType', required: true },
  points_reward: { type: Number, required: true },
  is_active: { type: Boolean, default: true },
  media_link: { type: String },
  required_action: { type: String },
  task_parameters: { type: Schema.Types.Mixed }
}, { collection: "adminTasks", timestamps: true });

export default mongoose.models.AdminTask || mongoose.model<AdminTask>("AdminTask", AdminTaskSchema);