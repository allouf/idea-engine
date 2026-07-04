import mongoose, { Schema, Document } from "mongoose";

interface Group extends Document {
  name: string;
  members: mongoose.Types.ObjectId[];
  created_at: Date;
}

const GroupSchema: Schema = new Schema({
  name: { type: String, required: true },
  members: [{ type: mongoose.Types.ObjectId, ref: 'User  ' }],
  created_at: { type: Date, default: Date.now }
}, { collection: "groups", timestamps: true });

export default mongoose.models.Group || mongoose.model<Group>("Group", GroupSchema);