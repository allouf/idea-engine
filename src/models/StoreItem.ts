import mongoose, { Schema, Document } from "mongoose";

interface StoreItem extends Document {
  name: string;
  price: number; // Price in points or TG Stars
  type: 'part' | 'upgrade' | 'accessory'; // Type of item
  created_at: Date;
}

const StoreItemSchema: Schema = new Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  type: { type: String, enum: ['part', 'upgrade', 'accessory'], required: true },
  created_at: { type: Date, default: Date.now }
}, { collection: "storeItems", timestamps: true });

export default mongoose.models.StoreItem || mongoose.model<StoreItem>("StoreItem", StoreItemSchema);