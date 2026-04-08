import express from "express";
import OrderController from "./order.controller.js";
import jwtAuth from "../../middlewares/jwt.middleware.js";

export const router = express.Router();
const orderController = new OrderController();
router.post("/", jwtAuth, (req, res) => {
    orderController.placeOrder(req, res);
})