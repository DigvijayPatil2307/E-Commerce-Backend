import UserModel from "../user/user.model.js";
export default class ProductModel {
  constructor(name, desc, imgUrl, category, price, sizes) {
    // this.id = id;
    this.name = name;
    this.desc = desc;
    this.imgUrl = imgUrl;
    this.category = category;
    this.price = price;
    this.sizes = sizes;
  }

  static getAllProducts() {
    return products;
  }

  static addProduct(productObj) {
    products.push({ id: products.length + 1, ...productObj });
  }

  static getOneProduct(productId) {
    return products.find((product) => product.id === productId);
  }

  static filterProduct(minPrice, maxPrice, category) {
    return products.filter(
      (product) =>
        (!minPrice || product.price >= minPrice) &&
        (!maxPrice || product.price <= maxPrice) &&
        (!category || product.category === category),
    );
  }

  static rateProduct(userId, productId, rating) {
    // check is user is valid user
    const user = UserModel.getUserById(userId);
    if (!user) {
      return "User not found";
    }
    // check is product is valid user
    const product = products.find((product) => product.id === productId);
    if (!product) {
      return "Product not found";
    }
    // check is already rating present or not
    if (!product.ratings) {
      product.ratings = [];
      product.ratings.push({ userId, rating });
    } else {
      // product.rating already present

      // check is rating is available for current user
      const existingUserRatingIndx = product.ratings.findIndex(
        (userRating) => userRating.userId === userId,
      );
      if (existingUserRatingIndx >= 0) {
        // previous rating by this user is available , not just update
        product.ratings[existingUserRatingIndx] = { userId, rating };
      } else {
        product.ratings.push({ userId, rating });
      }
    }
  }
}

let products = [
  new ProductModel(
    1,
    "Classic White T-Shirt",
    "Premium cotton white t-shirt for everyday comfort.",
    "/images/white-tshirt.jpg",
    "Clothing",
    499,
    ["S", "M", "L", "XL"],
  ),
  new ProductModel(
    2,
    "Slim Fit Blue Jeans",
    "Stylish slim fit blue jeans with stretch fabric.",
    "/images/blue-jeans.jpg",
    "Clothing",
    1299,
    ["30", "32", "34", "36"],
  ),
  new ProductModel(
    3,
    "Running Shoes",
    "Lightweight running shoes with breathable mesh.",
    "/images/running-shoes.jpg",
    "Footwear",
    2499,
    [7, 8, 9, 10],
  ),
  new ProductModel(
    4,
    "Leather Wallet",
    "Genuine leather wallet with multiple card slots.",
    "/images/wallet.jpg",
    "Accessories",
    799,
    [],
  ),
  new ProductModel(
    5,
    "Casual Hoodie",
    "Warm and comfortable hoodie for winter season.",
    "/images/hoodie.jpg",
    "Clothing",
    1599,
    ["M", "L", "XL"],
  ),
];
