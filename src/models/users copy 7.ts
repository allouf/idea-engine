import mongoose, { Schema, Document } from "mongoose";

interface User extends Document {
  username: string;
  created_at: Date;
  updated_at: Date;
  total_points: number;
  profit_per_hour: number;
  last_login: Date;
  energy_level: number;
  level: number;
  avatar_id: mongoose.Types.ObjectId;
  invited_friends_count: number;
  bot_friends_count: number;
  current_day_rewards: number;
  auto_tap_duration: number;
  referral_code: string; // New field for referral system
  friends: mongoose.Types.ObjectId[]; // List of invited friends
}

const UserSchema: Schema = new Schema({
  username: { type: String, required: true, unique: true, lowercase: true },
  created_at: { type: Date, default: Date.now },
  updated_at: { type: Date, default: Date.now },
  total_points: { type: Number, default: 0 },
  profit_per_hour: { type: Number, default: 0 },
  last_login: { type: Date },
  energy_level: { type: Number, default: 100 },
  level: { type: Number, default: 1 },
  avatar_id: { type: mongoose.Types.ObjectId, ref: 'Avatar' },
  invited_friends_count: { type: Number, default: 0 },
  bot_friends_count: { type: Number, default: 0 },
  current_day_rewards: { type: Number, default: 0 },
  auto_tap_duration: { type: Number, default: 0 },
  referral_code: { type: String, unique: true },
  friends: [{ type: mongoose.Types.ObjectId, ref: 'User ' }]
}, { collection: "users", timestamps: true });

export default mongoose.models.User || mongoose.model<User>("User ", UserSchema);