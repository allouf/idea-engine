import mongoose, { Schema, Document } from "mongoose";

interface DailyReward extends Document {
  user_id: mongoose.Types.ObjectId;
  reward_points: number;
  claimed: boolean; // Indicates if the reward has been claimed
  created_at: Date;
}

const DailyRewardSchema: Schema = new Schema({
  user_id: { type: mongoose.Types.ObjectId, ref: 'User  ', required: true },
  reward_points: { type: Number, required: true },
  claimed: { type: Boolean, default: false },
  created_at: { type: Date, default: Date.now }
}, { collection: "dailyRewards", timestamps: true });

export default mongoose.models.DailyReward || mongoose.model<DailyReward>("DailyReward", DailyRewardSchema);