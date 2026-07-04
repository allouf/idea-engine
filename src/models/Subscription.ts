import mongoose, { Schema, Document } from "mongoose";

interface Subscription extends Document {
  user_id: mongoose.Types.ObjectId;
  plan_id: mongoose.Types.ObjectId;
  start_date: Date;
  end_date: Date;
  is_active: boolean;
}

const SubscriptionSchema: Schema = new Schema({
  user_id: { type: mongoose.Types.ObjectId, ref: 'User   ', required: true },
  plan_id: { type: mongoose.Types.ObjectId, ref: 'Plan', required: true },
  start_date: { type: Date, required: true },
  end_date: { type: Date, required: true },
  is_active: { type: Boolean, default: true }
}, { collection: "subscriptions", timestamps: true });

export default mongoose.models.Subscription || mongoose.model<Subscription>("Subscription", SubscriptionSchema);