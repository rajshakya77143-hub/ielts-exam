import { Request, Response } from "express";
import { User } from "../../models/user.model";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { authRequest } from "../../middleware/auth.middleware";


export const registerUser = async (req: Request, res: Response) => {
  try {
    const { name, email, password } = req.body;

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({ success: false, message: "User already exists" })
    }
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role: "student"
    })

    const userResponse = {
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      createdAt: user.createdAt
    }
    res.status(201).json({ success: true, message: "User register successfully", userResponse });


  }
  catch (err) {
    res.status(500).json({ success: false, message: "Server error", err });
  }

}

export const loginUser = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password required",
      });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: "Invalid credentials" });
    }

    const token = jwt.sign(
      {
        userId: user._id,
        role: user.role
      },
      process.env.JWT_SECRET as string,
      { expiresIn: "7d" }
    )

    res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export const getCurrentUser = async (req: authRequest, res: Response) => {
  try {
    const user = await User.findById(req.user.userId).select("-password");
    res.status(200).json({
      success: true,
      user,
      message: 'get current user successfully'
    })
  }
  catch (error) {
    return res.status(500).json({ success: false, message: "Server error" })
  }

}

export const getAllUser = async (req: authRequest, res: Response) => {
  try {
    const user = await User.find().select("-password").sort({createdAt:-1});
    res.status(200).json({
      success: true,
      user,
      message: 'get all user successfully'
    })
  }
  catch (error) {
    return res.status(500).json({ success: false, message: "Server error" })
  }

}