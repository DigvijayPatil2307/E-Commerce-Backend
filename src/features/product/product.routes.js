import express from "express";
import ProductController from "./product.controller.js";
import { fileUpload } from "../../middlewares/fileUpload.middleware.js";
import AuthProvider from "../../middlewares/basicAuth.middleware.js";
import jwtAuth from "../../middlewares/jwt.middleware.js";

export const router = express.Router();
const productController = new ProductController();

router.get("/", jwtAuth, (req, res) => {
  productController.getAllProducts(req, res);
});

router.post("/add-product", fileUpload.single("imgUrl"), (req, res) => {
  productController.addProduct(req, res);
});

router.get("/get/:id", (req, res) => {
  productController.getOneProduct(req, res);
});

router.get("/filter", (req, res) => {
  productController.filterProduct(req, res);
});
router.post("/rate", jwtAuth, (req, res) => {
  productController.rateProduct(req, res);
});

router.get("/avg", (req, res) => {
  productController.averagePricePerCategory(req, res);
});
