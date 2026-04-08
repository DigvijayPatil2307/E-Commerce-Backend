import mongoose from "mongoose";
import { ObjectId } from "mongodb";
import UserSchema from "./user.schema.js";

const UserModel = mongoose.model("users", UserSchema);

export default class UserRepository {
  async signUp(user) {
    console.log("User data in new Repo : ", user);
    try {
      const newUser = new UserModel(user);
      await newUser.save();
      return newUser;
    } catch (err) {
      throw err;
    }
  }

  async findUserByEmail(email) {
    try {
      const user = UserModel.findOne({ email });
      return user;
    } catch (err) {
      throw err;
    }
  }

  async resetPassword(userId, newPassword) {
    userId = new ObjectId(userId);
    try {
      const user = await UserModel.findById(userId);
      if (!user) {
        throw err.message("User Not Found");
      }
      user.password = newPassword;
      user.save();
      return;
    } catch (err) {
      throw err;
    }
  }
}
