import { ObjectId } from "mongodb";
import { getClient, getDB } from "../../config/mongodbConnection.js";
import OrderModel from "./order.model.js";

export default class OrderRepository {
  constructor() {
    this.collection = "orders";
  }
  async placeOrder(userId) {
    const client = getClient();
    const session = client.startSession();
    try {
      const db = getDB();

      session.startTransaction();
      // 1. get the cart items, calculate the total amount
      const items = await this.getTotalAmout(userId, session);
      const finalTotalAmount = items.reduce(
        (acc, item) => acc + item.totalAmount,
        0,
      );

      // 2.create the order
      const newOrder = new OrderModel(
        new ObjectId(userId),
        finalTotalAmount,
        new Date(),
      );
      await db.collection(this.collection).insertOne(newOrder, { session });

      // 3 . reduce the quantity from stock of product
      for (let item of items) {
        await db.collection("products").updateOne(
          {
            _id: new ObjectId(item.productId),
          },
          { $inc: { stock: -item.quantity } },
          { session },
        );
      }

      // 4. clear cart item
      await db
        .collection("cartItems")
        .deleteMany({ userId: new ObjectId(userId) }, { session });
      session.commitTransaction();
      session.endSession();
      return;
    } catch (err) {
      await session.abortTransaction();
      session.endSession();
      throw err;
    }
  }

  async getTotalAmout(userId, session) {
    try {
      const db = getDB();
      const collection = db.collection("cartItems");
      const items = await collection
        .aggregate(
          [
            {
              // stage 1 - get matching items only from cart item
              $match: { userId: new ObjectId(userId) },
            },
            // get the whole product with userId from "products" collections
            {
              $lookup: {
                from: "products",
                localField: "productId",
                foreignField: "_id",
                as: "productInfo",
              },
            },
            // now unwind the productInfo
            {
              $unwind: "$productInfo",
            },
            // now calculate total
            {
              $addFields: {
                totalAmount: {
                  $multiply: ["$productInfo.price", "$quantity"],
                },
              },
            },
          ],
          { session },
        )
        .toArray();
      return items;
    } catch (err) {
      throw err;
    }
  }
}
