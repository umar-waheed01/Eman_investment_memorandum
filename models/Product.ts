import mongoose, { Schema, Document } from "mongoose";

export interface IProduct extends Document {
  name: string;
  description: string;
  price: number;
  category: "men" | "women" | "unisex";
  sizeOptions: string[];
  imageURLs: string[];
  stock: {
    [key: string]: number;
  };
  featured: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const ProductSchema = new Schema<IProduct>(
  {
    name: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    category: {
      type: String,
      enum: ["men", "women", "unisex"],
      required: true,
    },
    sizeOptions: [
      {
        type: String,
        required: true,
      },
    ],
    imageURLs: [
      {
        type: String,
        required: true,
      },
    ],
    stock: {
      type: Map,
      of: Number,
      default: {},
    },
    featured: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.Product || mongoose.model<IProduct>("Product", ProductSchema);

