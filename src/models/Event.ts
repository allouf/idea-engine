import mongoose, { Schema, Document } from "mongoose";

interface Event extends Document {
  title: string;
  description: string;
  start_time: Date;
  end_time: Date;
  is_active: boolean;
  participants: mongoose.Types.ObjectId[]; // List of participants
}

const EventSchema: Schema = new Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  start_time: { type: Date, required: true },
  end_time: { type: Date, required: true },
  is_active: { type: Boolean, default: true },
  participants: [{ type: mongoose.Types.ObjectId, ref: 'User   ' }]
}, { collection: "events", timestamps: true });

export default mongoose.models.Event || mongoose.model<Event>("Event", EventSchema);