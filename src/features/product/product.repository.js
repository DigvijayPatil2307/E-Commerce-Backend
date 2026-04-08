import { ObjectId } from "mongodb";
import { getDB } from "../../config/mongodbConnection.js";
import mongoose from "mongoose";
import { ProductSchema } from "./product.schema.js";
import { ReviewSchema } from "./review.schema.js";
import CustomErrorHanlder from "../../error handlers/customErrorHandler.js";
import { categorySchema } from "./category.schema.js";

const ProductModel = mongoose.model("Product", ProductSchema);  
const ReviewModel = mongoose.model("Review", ReviewSchema);
const CategoryModel = mongoose.model("Category", categorySchema);

export default class ProductRepository {
  constructor() {
    this.collection = "products";
  }

  // add the product to the db
  async addProduct(productObj) {
    try {
      let newProduct = new ProductModel(productObj);
      const savedProduct = await newProduct.save();

      // now update the product in each category
      await CategoryModel.updateMany(
        { _id: { $in: productObj.categories } },
        {
          $push: { products: new ObjectId(savedProduct._id) },
        },
      );
      return newProduct;
    } catch (err) {
      throw err;
    }
  }

  // to retrive all the products
  async getAllProducts() {
    try {
      const db = getDB();
      const collection = db.collection(this.collection);
      const products = await collection.find({}).toArray();
      return products;
    } catch (err) {
      throw err;
    }
  }

  // to retriv only one product
  async getOneProduct(productId) {
    try {
      const db = getDB();
      const collection = db.collection(this.collection);
      const product = await collection.findOne({
        _id: new ObjectId(productId),
      });
      return product;
    } catch (err) {
      throw err;
    }
  }

  async filterProduct(minPrice, category) {
    try {
      const db = getDB();
      const collection = db.collection(this.collection);
      const filterExp = {};
      if (minPrice) {
        filterExp.price = { $gte: parseFloat(minPrice) };
      }
      // if (maxPrice) {
      //   filterExp.price = { ...filterExp.price, $lte: parseFloat(maxPrice) };
      // }
      if (category) {
        // filterExp = {$and : [{category : category},filterExp]}
        filterExp = { $or: [{ category: category }, filterExp] };
        // filterExp.category = category;
      }
      const filteredProduct = await collection
        .find(filterExp)
        .project({ name: 1, price: 1, rating: { $slice: -1 } })
        .toArray();
      return filteredProduct;
    } catch (err) {
      throw err;
    }
  }

  async rateProduct(userId, productId, prodRating) {
    userId = new ObjectId(userId);
    productId = new ObjectId(productId);
    try {
      // first check is product exist or not to review
      const product = await ProductModel.findById(productId);
      if (!product) {
        // no found
        throw new CustomErrorHanlder(
          "Product not found form product repository",
          404,
        );
      }
      // product found, now check is user alredy have the reivew the product or not
      let user = await ReviewModel.findOne({ productId, userId });
      if (user) {
        // user already exist only update the user rating
        user.rating = prodRating;
        await user.save();
      } else {
        user = new ReviewModel({
          productId,
          userId,
          rating: prodRating,
        });
        await user.save();
      }

      // add the review Id in the product reviews array
      product.reviews.push(user._id);
      await product.save();
      return;
    } catch (err) {
      throw err;
    }
  }

  // async rateProduct(userId, productId, prodRating) {
  //   try {
  //     const db = getDB();
  //     const collection = db.collection(this.collection);

  //     // $pull will remove the existing entry
  //     await collection.updateOne(
  //       { _id: new ObjectId(productId) },
  //       {
  //         $pull: { rating: { userId: new ObjectId(userId) } },
  //       },
  //     );

  //     // and then insert new one
  //     return await collection.updateOne(
  //       { _id: new ObjectId(productId) },
  //       {
  //         $push: {
  //           rating: { userId: new ObjectId(userId), rating: prodRating },
  //         },
  //       },
  //     );
  //   } catch (err) {
  //     throw err;
  //   }
  // }

  async avgPricePerCategory() {
    console.log("Inside the avg product repository");
    try {
      // here I have used the aggreagation operator
      const db = getDB();
      const collection = db.collection(this.collection);
      return await collection
        .aggregate([
          {
            $group: { _id: "$category", avgPrice: { $avg: "$price" } },
          },
        ])
        .toArray();
    } catch (err) {
      throw err;
    }
  }
}
