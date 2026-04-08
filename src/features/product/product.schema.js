import mongoose from "mongoose";

export const ProductSchema = new mongoose.Schema({
  name: String,
  description: String,
  imgUrl: String,
  category: String,
  price: Number,
  sizes: [String],
  reviews: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "reviews",
    },
  ],
  categories: [{ type: mongoose.Schema.Types.ObjectId, ref: "category" }],
});
