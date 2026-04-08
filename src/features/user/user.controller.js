import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import UserModel from "./user.model.js";
// import UserRepository from "./user.repository.js";
import UserRepository from "./user.repository_new.js"; // for demonstration of mongoose
export default class UserController {
  constructor() {
    this.userRepository = new UserRepository();
  }

  async signUp(req, res) {
    // now do not call the model , call the repositoy level to add the uesr in db
    const { name, email, password, typeOfUser } = req.body;

    try {
      // first bcrypt the passsword then store
      const hashedPassword = await bcrypt.hash(password, 12);
      let newUser = new UserModel(name, email, hashedPassword, typeOfUser);
      newUser = await this.userRepository.signUp(newUser);
      return res.status(201).json({ success: true, user: newUser });
    } catch (err) {
      return res.status(404).json({ success: false, err: err.message });
    }
  }

  async signIn(req, res) {
    try {
      const { email, password } = req.body;
      let user = await this.userRepository.findUserByEmail(email);
      if (!user) {
        // if user not exist
        return res.status(404).json({
          success: false,
          msg: "User not foud, please register first.",
        });
      }
      let isMatched = await bcrypt.compare(password, user.password);
      if (isMatched) {
        const token = jwt.sign(
          {
            userId: user._id,
            email: user.email,
          },
          process.env.JWT_SECRETE,
          {
            expiresIn: "1h",
          },
        );
        return res
          .status(200)
          .json({ token, message: "User logged in successfully...!" });
      }

      return res
        .status(404)
        .json({ success: false, msg: "Invalid Crendentials" });
    } catch (err) {
      return res.status(404).json({ success: false, err: err.message });
    }
  }

  async resetPassword(req, res) {
    let { newPassword } = req.body;
    const userId = req.userId;
    // hash the password
    newPassword = await bcrypt.hash(newPassword, 12);
    try {
      await this.userRepository.resetPassword(userId, newPassword);
      return res.status(200).send("Password is reset..!");
    } catch (err) {
      return res.status(500).send(err.message);
    }
  }
}
