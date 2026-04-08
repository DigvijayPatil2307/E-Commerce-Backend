import { ObjectId } from "mongodb";
import { getDB } from "../../config/mongodbConnection.js";
import CartModel from "./cart.model.js";
import { use } from "react";
export default class CartRepository {
  constructor() {
    this.collection = "cartItems";
  }
  async addToCart(productId, userId, quantity) {
    try {
      const db = getDB();
      const collection = db.collection(this.collection);
      productId = new ObjectId(productId);
      userId = new ObjectId(userId);
      let newCartItem = new CartModel(productId, userId, quantity);

      await collection.updateOne(
        { productId, userId },
        { $inc: { quantity: quantity } },
        { upsert: true },
      );
      return;
    } catch (err) {
      throw err;
    }
  }

  async getCartItems(userId) {
    try {
      const db = getDB();
      const collection = db.collection(this.collection);
      const cartItems = await collection
        .find({ userId: new ObjectId(userId) })
        .toArray();
      return cartItems;
    } catch (err) {
      throw err;
    }
  }

  async deleteCartItem(cartItemId, userId) {
    try {
      const db = getDB();
      const collection = db.collection(this.collection);
      const deletedCartItem = await collection.deleteOne({
        _id: new ObjectId(cartItemId),
        userId: new ObjectId(userId),
      });
      return deletedCartItem.deletedCount > 0; // deletedCount is attribute in mongodb
    } catch (err) {
      throw err;
    }
  }
}
