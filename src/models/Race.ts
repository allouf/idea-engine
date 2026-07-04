import mongoose, { Schema, Document } from "mongoose";

interface Race extends Document {
  participants: mongoose.Types.ObjectId[]; // List of user IDs participating
  race_type: 'sprint' | 'endurance' | 'time_trial' | 'rally' | 'formula' | 'street' | 'drift' | 'touring';
  winner_id?: mongoose.Types.ObjectId; // ID of the winning user
  start_time: Date;
  end_time?: Date; // Optional end time for the race
  created_at: Date;
}

const RaceSchema: Schema = new Schema({
  participants: [{ type: mongoose.Types.ObjectId, ref: 'User  ', required: true }],
  race_type: { type: String, enum: ['sprint', 'endurance', 'time_trial', 'rally', 'formula', 'street', 'drift', 'touring'], required: true },
  winner_id: { type: mongoose.Types.ObjectId, ref: 'User  ' },
  start_time: { type: Date, required: true },
  end_time: { type: Date },
  created_at: { type: Date, default: Date.now }
}, { collection: "races", timestamps: true });

export default mongoose.models.Race || mongoose.model<Race>("Race", RaceSchema);