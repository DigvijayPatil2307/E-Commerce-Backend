import dotenv from "dotenv";
dotenv.config();
import express from "express";
import bodyParser from "body-parser";
import cors from "cors";
import { router as productRouter } from "./src/features/product/product.routes.js";
import { router as userRouter } from "./src/features/user/user.routes.js";
import { router as cartRouter } from "./src/features/cart/cart.routes.js";
import { router as orderRouter } from "./src/features/order/order.routes.js";
import {router as likeRouter}  from "./src/features/like/like.routes.js";
import loggerMiddlware from "./src/middlewares/logger.middleware.js";
import CustomErrorHanlder from "./src/error handlers/customErrorHandler.js";
import connectToMongoDB from "./src/config/mongodbConnection.js";
import getMongooseConnection from "./src/config/mongooseConnection.js";
const server = express();
server.use(bodyParser.json()); // to parse the json data
server.get("/", (req, res) => {
  res.send("E-commerce API testing successfull...!");
});

server.use(loggerMiddlware);

// Redirect all the product routes to the product.routes.js
server.use("/api/products", productRouter);
server.use("/api/users", userRouter);
server.use("/api/cart", cartRouter);
server.use("/api/orders", orderRouter);
server.use("/api/likes", likeRouter);

// this middleware is only called when above api request is not matching...!
server.use((req, res) => {
  res.status(404).send("Requesting API is not found");
});

/**
 * Here the CORS policy might be not making the sense, but in case of the connecting the frontend with backend
 * Frontend / client is running on localhost / 127.0.0.7 on different port client -> 5500 , backend(server) -> 3000
 * then request will be blocked by the CORS policy,
 * In that case use the below code
 */

// server.use((req, res, next) => {
//   req.header("Access-Control-Allow-Origin", "http://localhost:5500");
//   req.header("Access-Control-Allow-Headers", "*");
//   req.header("Access-Control-Allow-Methods", "*");
//   //return ok for the preflight request
//   if (req.method == "OPTIONS") {
//     return res.sendStatus(200);
//   }
//   next();
// });

// -----Option to above code is using CORS inbuid function------
// to restrict the origin
// let corsOptions = {
//   origin : 'http://127.0.0.7:5500',
// }
// server.use(cors(corsOptions)); // by default it will allow the access to all origin

// application level error handling

// look the implementation in 'cart.model.js'
server.use((err, req, res, next) => {
  console.log("Inside the application error handling level");
  if (err instanceof CustomErrorHanlder) {
    return res.status(err.code).json(err.message);
  }
  return res
    .status(500)
    .send("Something went wrong, please try again after some time...!");
});

server.listen(3200, () => {
  console.log("Server listen on port 3200");
  // connectToMongoDB();
  getMongooseConnection();
});
