import mongoose, { Schema, Document } from "mongoose";

interface UserProfile extends Document {
  user_id: mongoose.Types.ObjectId;
  bio?: string;
  website?: string;
  social_links?: any; // Define a more specific type if needed
}

const UserProfileSchema: Schema = new Schema({
  user_id: { type: mongoose.Types.ObjectId, ref: 'User  ', required: true },
  bio: { type: String },
  website: { type: String },
  social_links: { type: Schema.Types.Mixed }
}, { collection: "userProfiles", timestamps: true });

export default mongoose.models.UserProfile || mongoose.model<UserProfile>("User Profile", UserProfileSchema);