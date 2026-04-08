import mongoose from "mongoose";
import { ObjectId } from "mongodb";
import { likeSchema } from "./like.schema.js";

const likeModel = mongoose.model("Like", likeSchema);
export default class LikeRepository {
  async likeByProductType(productId, userId) {
    productId = new ObjectId(productId);
    userId = new ObjectId(userId);
    try {
      const newLikeItem = new likeModel({
        user: userId,
        likeable: productId,
        types: "Product",
      });
      await newLikeItem.save();
    } catch (err) {
      throw err;
    }
  }

  async likeByCategoryType(categoryId, userId) {
    categoryId = new ObjectId(categoryId);
    userId = new ObjectId(userId);
    try {
      const newLikeItem = new likeModel({
        user: userId,
        likeable: categoryId,
        types: "Category",
      });
      await newLikeItem.save();
    } catch (err) {
      throw err;
    }
  }

  async getLikes(id, type) {
    id = new ObjectId(id);

    try {
      const likes = await likeModel
        .find({
          likeable: id,
          types: type,
        })
        .populate("user")
        .populate({ path: "likeable", model: type });
        return likes;
    } catch (err) {
      throw err;
    }
  }
}
