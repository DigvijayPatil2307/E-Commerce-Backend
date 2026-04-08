import ProductModel from "./product.model.js";
import ProductRepository from "./product.repository.js";
export default class ProductController {
  constructor() {
    this.productRepository = new ProductRepository();
  }

  async getAllProducts(req, res) {
    try {
      const products = await this.productRepository.getAllProducts();
      return res.status(200).send(products);
    } catch (err) {
      return res.status(500).send(err.message);
    }
  }

  async getOneProduct(req, res) {
    let productId = req.params.id;
    try {
      const product = await this.productRepository.getOneProduct(productId);
      if (!product) {
        return res
          .status(404)
          .send(`Product with id : ${productId} not found...!`);
      }
      return res.status(200).send(product);
    } catch (err) {
      return res.status(500).send(err.message);
    }
  }

  async addProduct(req, res) {
    const productObj = {
      ...req.body,
      sizes: req.body.sizes.split(","), // convert the string into array with seperator ','
      imgUrl: req.file.filename,
    };

    try {
      this.productRepository.addProduct(productObj);
      return res.status(201).send(productObj);
    } catch (err) {
      return res.status(500).send(err.message);
    }
  }

  async rateProduct(req, res) {
    const { productId, rating } = req.query;
    const userId = req.userId;
    console.log("userId in controller ", userId);
    try {
      const ratedProduct = await this.productRepository.rateProduct(
        userId,
        productId,
        parseFloat(rating),
      );
      return res.status(200).json({
        product: ratedProduct,
        msg: "rate to product successfully..!",
      });
    } catch (err) {
      return res.status(500).send(err.message);
    }
  }

  /**
   * for this I will hit the query parameter in api like below
   * - http://localhost:3200/api/products/filter?minPrice=10&maxPrice=30&category=clothing
   */
  async filterProduct(req, res) {
    const minPrice = parseFloat(req.query.minPrice);
    const maxPrice = parseFloat(req.query.maxPrice);
    const category = parseFloat(req.query.category);
    console.log("Inside filter type of query params : ", typeof minPrice);
    try {
      const filteredProduct = await this.productRepository.filterProduct(
        minPrice,
        // maxPrice, commenting out while checking the logical operators
        category,
      );
      if (!filteredProduct) {
        return res.status(404).send("Product not found");
      }
      return res.status(200).send(filteredProduct);
    } catch (err) {
      return res.status(500).send(err.message);
    }
  }

  async averagePricePerCategory(req, res) {
    console.log("Inside the avg product controller");
    try {
      const result = await this.productRepository.avgPricePerCategory();
      return res.status(200).send(result);
    } catch (err) {
      return res.status(500).send(err.message);
    }
  }
}
