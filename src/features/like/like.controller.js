import { ObjectId } from "mongodb";
import LikeRepository from "./like.repository.js";

export default class LikeController {
  constructor() {
    this.likeRepository = new LikeRepository();
  }

  async likeItem(req, res, next) {
    const { id, type } = req.body;
    const userId = new ObjectId(req.userId);
    try {
      if (type !== "Product" && type !== "Category") {
        return res.status(404).send("Invalid type");
      }

      if (type === "Product") {
        await this.likeRepository.likeByProductType(id, userId);
      } else {
        await this.likeRepository.likeByCategoryType(id, userId);
      }
      return res.status(201).send("Like added successfully...!");
    } catch (err) {
      return res.status(500).send(err.message);
    }
  }

  async getLikes(req, res, next) {
    const { id, type } = req.query;
    try {
      const allLikes = await this.likeRepository.getLikes(id, type);
      return res.status(200).send(allLikes);
    } catch (err) {
      return res.status(500).send(err.message);
    }
  }
}
