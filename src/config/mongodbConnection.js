import { MongoClient } from "mongodb";
import CustomErrorHanlder from "../error handlers/customErrorHandler.js";

// do not write 127.0.0.7 insted of localhost it will not connect
// let url = 'mongodb://localhost:27017/ecomdb'
let client;

async function connectToMongoDB() {
  try {
    const clientInstance = await MongoClient.connect(process.env.MONGODB_URL);
    client = clientInstance;
    createIndexes(client.db());
    console.log("Connected to mongoDB successfully...!");
  } catch (err) {
    console.log(err);
  }
}

export function getDB() {
  return client.db();
}

export function getClient() {
  return client;
}

const createIndexes = async (db) => {
  try {
    await db.collection("products").createIndex({ price: 1 }); // single field index  ('1' represents ascending order)
    await db.collection("products").createIndex({name : 1, category : -1}); // compound index ('-1' represents ascending order)
    await db.collection("products").createIndex({desc : "text"}); // text index

  } catch (err) {
    throw new CustomErrorHanlder("Error in data base index creatino", 500);
  }
};
export default connectToMongoDB;
