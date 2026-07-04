import mongoose, { Schema, Document } from "mongoose";

interface Leaderboard extends Document {
  user_id: mongoose.Types.ObjectId;
  total_points: number;
  rank: number;
  created_at: Date;
}

const LeaderboardSchema: Schema = new Schema({
  user_id: { type: mongoose.Types.ObjectId, ref: 'User  ', required: true },
  total_points: { type: Number, required: true },
  rank: { type: Number, required: true },
  created_at: { type: Date, default: Date.now }
}, { collection: "leaderboards", timestamps: true });

export default mongoose.models.Leaderboard || mongoose.model<Leaderboard>("Leaderboard", LeaderboardSchema);