import CartModel from "./cart.model.js";
import CartRepository from "./cart.repository.js";
export default class CartController {
  constructor() {
    this.cartRepository = new CartRepository();
  }
  async addToCart(req, res) {
    /**
     * Get the productID & quantity from API
     * Get the userID from the token
     */
    try {
      const { productId, quantity } = req.query;
      const userId = req.userId; //  I am setting the userId when the token is genereated in user login

      const newCartItem = await this.cartRepository.addToCart(
        productId,
        userId,
        Number(quantity),
      );
      return res.status(201).send("cart item added");
    } catch (err) {
      return res.status(404).send(err.message);
    }
  }

  async getCartItems(req, res) {
    const { userId } = req.query;
    try {
      const cartItems = await this.cartRepository.getCartItems(userId);
      return res.status(200).send(cartItems);
    } catch (err) {
      return res.status(500).send(err.message);
    }
  }

  async deleteCartItem(req, res) {
    const cartItemId = req.params.id;
    const userId = req.userId;
    try {
      const deletedCartItem = await this.cartRepository.deleteCartItem(
        cartItemId,
        userId,
      );
      if (deletedCartItem) {
        return res
          .status(200)
          .json({ success: true, msg: "Cart Item deleted successfully..!" });
      }
      return res
        .status(404)
        .json({ success: false, msg: "Cart Item not found" });
    } catch (err) {
      return res.status(500).send(err.message);
    }
  }
}
