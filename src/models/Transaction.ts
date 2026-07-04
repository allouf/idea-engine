import mongoose, { Schema, Document } from "mongoose";

interface Transaction extends Document {
  user_id: mongoose.Types.ObjectId;
  amount: number;
  transaction_type: 'credit' | 'debit';
  created_at: Date;
}

const TransactionSchema: Schema = new Schema({
  user_id: { type: mongoose.Types.ObjectId, ref: 'User ', required: true },
  amount: { type: Number, required: true },
  transaction_type: { type: String, enum: ['credit', 'debit'], required: true },
  created_at: { type: Date, default: Date.now }
}, { collection: "transactions", timestamps: true });

export default mongoose.models.Transaction || mongoose.model<Transaction>("Transaction", TransactionSchema);