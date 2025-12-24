import mongoose, { Schema, Document } from "mongoose";

export interface IUser extends Document {
  name: string;
  email: string;
  emailVerified?: Date;
  image?: string;
  password?: string;
  role: "user" | "admin";
  avatarData?: {
    imageURL?: string;
    bodyData?: {
      height?: number;
      weight?: number;
      measurements?: {
        chest?: number;
        waist?: number;
        hips?: number;
      };
    };
  };
  wardrobe: mongoose.Types.ObjectId[];
  orders: mongoose.Types.ObjectId[];
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<IUser>(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    emailVerified: Date,
    image: String,
    password: String,
    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },
    avatarData: {
      imageURL: String,
      bodyData: {
        height: Number,
        weight: Number,
        measurements: {
          chest: Number,
          waist: Number,
          hips: Number,
        },
      },
    },
    wardrobe: [
      {
        type: Schema.Types.ObjectId,
        ref: "Product",
      },
    ],
    orders: [
      {
        type: Schema.Types.ObjectId,
        ref: "Order",
      },
    ],
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.User || mongoose.model<IUser>("User", UserSchema);

