import mongoose, { Schema, Document } from "mongoose";

interface TaskType extends Document {
  type_name: string;
  description?: string;
  parameters_schema?: any; // Define a more specific type if needed
}

const TaskTypeSchema: Schema = new Schema({
  type_name: { type: String, required: true },
  description: { type: String },
  parameters_schema: { type: Schema.Types.Mixed }
}, { collection: "taskTypes", timestamps: true });

export default mongoose.models.TaskType || mongoose.model<TaskType>("TaskType", TaskTypeSchema);