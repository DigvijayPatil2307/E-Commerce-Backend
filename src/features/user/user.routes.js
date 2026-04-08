import express from "express";
import UserController from "./user.controller.js";
import jwtAuth from "../../middlewares/jwt.middleware.js";

export const router = express.Router();

const userController = new UserController();

router.post("/signup", (req, res) => {
  userController.signUp(req, res);
});
router.post("/signin", (req, res) => {
  userController.signIn(req, res);
});

router.put("/reset", jwtAuth, (req, res) => {
  userController.resetPassword(req, res);
});
