import express from "express";
import CartController from "./cart.controller.js";
import jwtAuth from "../../middlewares/jwt.middleware.js";
export const router = express.Router();

const cartController = new CartController();
router.post("/add-to-cart", jwtAuth, (req, res) => {
  cartController.addToCart(req, res);
});
router.get("/getcart", (req, res) => {
  cartController.getCartItems(req, res);
});
router.delete("/:id", jwtAuth, (req,res) => {
    cartController.deleteCartItem(req, res);
});
