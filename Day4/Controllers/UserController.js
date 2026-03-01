import jwt from "jsonwebtoken";
import User from "../Models/User.js";
import Post from "../Models/Post.js";
import Comment from "../Models/Comment.js";
import bcrypt from "bcrypt";

const JWT_SECRET = process.env.JWT_SECRET || "karim-secret-key";
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || "1d";

const generateToken = (userId) => {
  return jwt.sign({ userId }, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
};

export default class UserController {
  static async signup(req, res) {
    try {
      const { name, email, password } = req.body;

      const existingUser = await User.findOne({ email });
      if (existingUser) {
        return res.status(400).json({
          message: "the email is already exist",
        });
      }

      const hashedPassword = await bcrypt.hash(password, 10);
      const user = await User.create({ name, email, password: hashedPassword });

      res.status(201).json({
        message: "User registered successfully.",
        data: {
          user,
        },
      });
    } catch (error) {
      res.status(400).json({
        message: "Failed to register user.",
        error: error.message,
      });
    }
  }

  static async signin(req, res) {
    try {
      const { email, password } = req.body;

      const user = await User.findOne({ email });

      if (!user) {
        return res.status(401).json({
          message: "Invalid email or password",
        });
      }

      const isPasswordValid = await bcrypt.compare(password, user.password);

      if (!isPasswordValid) {
        return res.status(401).json({
          message: "Invalid email or password",
        });
      }

      // Generate token
      const token = generateToken(user._id);

      // Remove password from response
      user.password = undefined;

      res.status(200).json({
        message: "Logged in successfully",
        data: {
          user,
          token,
        },
      });
    } catch (error) {
      res.status(500).json({
        message: "Login failed",
        error: error.message,
      });
    }
  }
}
