import mongoose, { Schema, Document } from "mongoose";

interface Task extends Document {
  user_id: mongoose.Types.ObjectId;
  description: string;
  points_reward: number;
  is_completed: boolean;
  task_type: 'daily' | 'weekly' | 'event'; // Different types of tasks
  created_at: Date;
}

const TaskSchema: Schema = new Schema({
  user_id: { type: mongoose.Types.ObjectId, ref: 'User ', required: true },
  description: { type: String, required: true },
  points_reward: { type: Number, required: true },
  is_completed: { type: Boolean, default: false },
  task_type: { type: String, enum: ['daily', 'weekly', 'event'], required: true },
  created_at: { type: Date, default: Date.now }
}, { collection: "tasks", timestamps: true });

export default mongoose.models.Task || mongoose.model<Task>("Task", TaskSchema);