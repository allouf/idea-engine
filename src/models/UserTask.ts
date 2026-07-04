import mongoose, { Schema, Document } from "mongoose";

interface UserTask extends Document {
  user_id: mongoose.Types.ObjectId;
  task_id: mongoose.Types.ObjectId;
  status: 'pending' | 'completed' | 'failed';
  feedback?: string;
}

const UserTaskSchema: Schema = new Schema({
  user_id: { type: mongoose.Types.ObjectId, ref: 'User ', required: true },
  task_id: { type: mongoose.Types.ObjectId, ref: 'AdminTask', required: true },
  status: { type: String, enum: ['pending', 'completed', 'failed'], default: 'pending' },
  feedback: { type: String }
}, { collection: "userTasks", timestamps: true });

export default mongoose.models.UserTask || mongoose.model<UserTask>("User Task", UserTaskSchema);