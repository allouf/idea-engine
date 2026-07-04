import mongoose, { Schema, Document } from "mongoose";

interface Avatar extends Document {
  user_id: mongoose.Types.ObjectId;
  avatar_properties: any; // Define a more specific type if needed
}

const AvatarSchema: Schema = new Schema({
  user_id: { type: mongoose.Types.ObjectId, ref: 'User ', required: true },
  avatar_properties: { type: Schema.Types.Mixed }
}, { collection: "avatars", timestamps: true });

export default mongoose.models.Avatar || mongoose.model<Avatar>("Avatar", AvatarSchema);