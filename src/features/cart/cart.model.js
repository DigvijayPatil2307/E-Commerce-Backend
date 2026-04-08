import CustomErrorHanlder from "../../error handlers/customErrorHandler.js";
import ProductModel from "../product/product.model.js";
import UserModel from "../user/user.model.js";
let cartItems = [];
export default class CartModel {
  constructor(productId, userId, quantity) {
    this.productId = productId;
    this.userId = userId;
    this.quantity = quantity;
  }

  static addToCart(productId, userId, quantity) {
    // validation for the productId & userId
    const product = ProductModel.getOneProduct(productId);
    if (!product) {
      // return { error: "Product not found" };
      throw new CustomErrorHanlder("Product not found", 404);
    }
    const user = UserModel.getUserById(userId);
    if (!user) {
      // return { error: "user not found" };
      throw new CustomErrorHanlder("User not found", 404);
    }

    // check for already have the product in cart, if yes then updata
    const existingCartItemIndx = cartItems.findIndex(
      (cart) => cart.userId === userId && cart.productId === productId,
    );
    if (existingCartItemIndx >= 0) {
      console.log("already exist");
      const updatedCartItem = { ...cartItems[existingCartItemIndx], quantity };
      cartItems[existingCartItemIndx] = updatedCartItem;
      return { newCartItem: updatedCartItem };
    }

    // now add to cart
    const newCartItem = new CartModel(productId, userId, quantity);
    cartItems.push(newCartItem);
    return { newCartItem };
  }

  static getCartItems(userId) {
    // check userId is valid or not
    const user = UserModel.getUserById(userId);
    if (!user) {
      return { error: "User not found" };
    }
    return cartItems.filter((cartItems) => cartItems.userId === userId);
  }

  static deleteCartItem(cartItemId, userId) {
    // validation for the userId

    const user = UserModel.getUserById(userId);
    if (!user) {
      return { success: false, error: "user not found" };
    }
    const deleteCartItemIndex = cartItems.findIndex(
      (cart) => cart.id === cartItemId && cart.userId === userId,
    );

    if (deleteCartItemIndex == -1) {
      return { success: false, error: "Cart Item not found" };
    }

    cartItems.splice(deleteCartItemIndex, 1);
    return { success: true, msg: "Cart Item delete successfully" };
  }
}
