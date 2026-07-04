import mongoose, { Schema, Document } from "mongoose";

interface NFT extends Document {
  car_id: mongoose.Types.ObjectId; // Reference to the car
  owner_id: mongoose.Types.ObjectId; // Owner of the NFT
  mint_date: Date;
  price: number; // Price for trading the NFT
}

const NFTSchema: Schema = new Schema({
  car_id: { type: mongoose.Types.ObjectId, ref: 'Car', required: true },
  owner_id: { type: mongoose.Types.ObjectId, ref: 'User  ', required: true },
  mint_date: { type: Date, default: Date.now },
  price: { type: Number, default: 0 }
}, { collection: "nfts", timestamps: true });

export default mongoose.models.NFT || mongoose.model<NFT>("NFT", NFTSchema);