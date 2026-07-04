import mongoose, { Schema, Document } from "mongoose";

interface Referral extends Document {
  referrer_id: mongoose.Types.ObjectId; // User who referred
  referred_id: mongoose.Types.ObjectId; // User who was referred
  reward_points: number; // Points earned from the referral
  created_at: Date;
}

const ReferralSchema: Schema = new Schema({
  referrer_id: { type: mongoose.Types.ObjectId, ref: 'User  ', required: true },
  referred_id: { type: mongoose.Types.ObjectId, ref: ' User   ', required: true },
  reward_points: { type: Number, required: true },
  created_at: { type: Date, default: Date.now }
}, { collection: "referrals", timestamps: true });

export default mongoose.models.Referral || mongoose.model<Referral>("Referral", ReferralSchema);