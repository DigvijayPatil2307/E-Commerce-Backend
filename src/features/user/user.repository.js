import { getDB } from "../../config/mongodbConnection.js";

export default class UserRepository {
    constructor() {
        this.collection = "users";
    }
  async signUp(newUser) {
    try {
      const db = getDB();
      const collection = db.collection(this.collection);
      await collection.insertOne(newUser);
      return newUser;
    } catch (err) {
      throw new Error("Something went wrong in database");
    }
  }

  async signIn(email, password) {
    try {
      const db = getDB();
      const collection = db.collection(this.collection);
      const user = await collection.findOne({ email, password });
      if (!user) {
        throw new Error(
          `User with email ${email} not found. Please register first`,
        );
      }
      return user;
    } catch (err) {
      throw err;
    }
  }

  async isValidUser(email, password) {
    try {
      const db = getDB();
      const collection = db.collection(this.collection);
      const user = await collection.findOne({ email, password });
      console.log("user in valid user : ", user);
      if (!user) {
        console.log("user does not exist return");
        return false;
      }
      console.log("return , user already exist");
      return true;
    } catch (err) {
      throw err;
    }
  }

  async findUserByEmail(email) {
    try{
        const db = getDB();
        const collection = db.collection(this.collection);
        const user = await collection.findOne({email});
        return user;
    } catch(err) {
        throw err;
    }
  }
}
