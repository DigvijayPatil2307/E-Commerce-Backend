import mongoose from "mongoose";
import dotenv from "dotenv";
import { categorySchema } from "../features/product/category.schema.js";
dotenv.config();
const url = process.env.MONGODB_URL;
console.log("MOngo url : ", url);

export default async function getMongooseConnection() {
  try {
    await mongoose.connect(url);
    console.log("Mongodb connection via mongoose connected successfully....!");
    await addProductCategory();
  } catch (err) {
    throw err;
  }
}

async function addProductCategory() {
  try {
    const categoryModel = new mongoose.model("category", categorySchema);
    const categories = await categoryModel.find();
    if (!categories || categories.length === 0) {
      await categoryModel.insertMany([ 
        { name: "Books" },
        { name: "Electronics" },
        { name: "Clothing" },
      ]);
      console.log("category added successfully....!");
    }
  } catch (err) {
    throw err;
  }
}
