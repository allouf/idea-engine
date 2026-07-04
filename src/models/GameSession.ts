import mongoose, { Schema, Document } from "mongoose";

interface GameSession extends Document {
  user_id: mongoose.Types.ObjectId;
  session_start: Date;
  session_end?: Date;
  score: number;
}

const GameSessionSchema: Schema = new Schema({
  user_id: { type: mongoose.Types.ObjectId, ref: 'User ', required: true },
  session_start: { type: Date, required: true },
  session_end: { type: Date },
  score: { type: Number, default: 0 }
}, { collection: "gameSessions", timestamps: true });

export default mongoose.models.GameSession || mongoose.model<GameSession>("GameSession", GameSessionSchema);