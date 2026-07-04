import mongoose, { Schema, Document, Model } from "mongoose";

// Define the Car interface extending Document
interface Car extends Document {
  user_id: mongoose.Types.ObjectId; // Reference to the user who owns the car
  carModel: string; // The model name of the car
  upgrades: {
    engine: number; // Level of engine upgrade
    suspension: number; // Level of suspension upgrade
    tires: number; // Level of tire upgrade
  };
  is_nft: boolean; // Indicates if the car is minted as an NFT
  nft_id?: string; // Optional NFT ID if minted
  created_at: Date; // Creation date of the car document
}

// Create the Car schema
const CarSchema: Schema<Car> = new Schema<Car>({
  user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User ', required: true },
  carModel: { type: String, required: true },
  upgrades: {
    engine: { type: Number, default: 0 },
    suspension: { type: Number, default: 0 },
    tires: { type: Number, default: 0 }
  },
  is_nft: { type: Boolean, default: false },
  nft_id: { type: String },
  created_at: { type: Date, default: Date.now }
}, { collection: "cars", timestamps: true });

// Create the Car model
const CarModel: Model<Car> = mongoose.models.Car || mongoose.model<Car>("Car", CarSchema);

export default CarModel;