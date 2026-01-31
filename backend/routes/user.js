const express = require("express");
const router = express.Router();
const zod = require("zod");
const { User, Account } = require("../db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { JWT_SECRET } = require("../config");
const { authMiddleware } = require("../middleware");

const Schema = zod.object({
  username: zod.string().email(),
  password: zod
    .string()
    .min(6)
    .regex(/[A-Z]/, "password must contain atleast capital letters")
    .regex(/[a-z]/, "password must contain atleast one small character")
    .regex(/[0-9]/, "Password must contain at least one digit")
    .regex(/[@$!%*?&]/, "Password must contain at least one special character"),
  firstname: zod
    .string()
    .min(2, "First name must be at least 2 characters")
    .regex(/^[A-Za-z]+$/, "First name must contain only letters"),

  lastname: zod
    .string()
    .min(2, "Last name must be at least 2 characters")
    .regex(/^[A-Za-z]+$/, "Last name must contain only letters"),
});


router.post("/signup", async (req, res) => {
  const response = Schema.safeParse(req.body);
  if (!response.success) {
    return res.status(411).json({
      msg: "input not valid",
    });
  }

  const existingUser = await User.findOne({
    username: req.body.username,
  });

  if (existingUser) {
    return res.status(400).json({
      msg: "username already exist",
    });
  }

  const hashedPassword = await bcrypt.hash(req.body.password, 10);

  const user = await User.create({
    username: req.body.username,
    password: hashedPassword,
    firstname: req.body.firstname,
    lastname: req.body.lastname,
  });


  const userId = user._id;
  const token = jwt.sign({ userId }, JWT_SECRET);

  try {
    await Account.create({
      userId,
      balance: 1 + Math.random() * 100000,
    });
  } catch (e) {
    console.error("Account creation error:", e);
  }

  res.status(200).json({
    msg: "token succesfully created",
    token,
  });


});

const signin = zod.object({
  username: zod.string().email(),
  password: zod
    .string()
    .min(6)
    .regex(/[A-Z]/, "password must contain atleast capital letters")
    .regex(/[a-z]/, "password must contain atleast one small character")
    .regex(/[0-9]/, "Password must contain at least one digit")
    .regex(/[@$!%*?&]/, "Password must contain at least one special character"),
});




router.post("/signin", async (req, res) => {
  const { success } = signin.safeParse(req.body);
  if (!success) {
    return res.status(411).json({
      message: "Email already taken / Incorrect inputs",
    });
  }

  const user = await User.findOne({
    username: req.body.username,
  });
  

  if (!user) {
    return res.status(400).json({
      msg: "user is not present",
    });
  }
  const isPasswordCorrect = await bcrypt.compare(
    req.body.password,
    user.password
  );

  if (!isPasswordCorrect) {
    return res.status(401).json({ message: "Incorrect password" });
  }
  const userId = user._id;
  const token = jwt.sign({ userId }, JWT_SECRET, { expiresIn: "1h" });

  res.status(200).json({
    msg: "Signin successful",
    token,
  });
});

const updateBody = zod.object({
  password: zod
    .string()
    .min(6, "Password must be at least 6 characters long")
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
    .regex(/[a-z]/, "Password must contain at least one lowercase letter")
    .regex(/[0-9]/, "Password must contain at least one digit")
    .regex(/[@$!%*?&]/, "Password must contain at least one special character")
    .optional(),

  firstName: zod
    .string()
    .min(2, "First name must be at least 2 characters")
    .regex(/^[A-Za-z]+$/, "First name must only contain letters")
    .optional(),

  lastName: zod
    .string()
    .min(2, "Last name must be at least 2 characters")
    .regex(/^[A-Za-z]+$/, "Last name must only contain letters")
    .optional(),
});


router.put("/", authMiddleware, async (req, res) => {
  const response = updateBody.safeParse(req.body);
  if (!response.success) {
    return res.status(403).json({
      msg: "cannot update the value due to wrong inputs",
    });
  }

  await User.updateOne({ _id: req.userId }, { $set: req.body });
  res.json({
    msg: "updated succesfully",
  });
});


router.get("/bulk", async (req, res) => {
  const filter = req.query.filter || "";
  const users = await User.find({
    $or: [
      {
        firstname: {
          $regex: filter,
          $options: "i",
        },
      },
      {
        lastname: {
          $regex: filter,
          $options: "i",
        },
      },
    ],
  });

  res.json({
    users: users.map((user) => {
      return {
        username: user.username,
        firstname: user.firstname,
        lastname: user.lastname,
        _id: user._id,
      };
    }),
  });
});

module.exports = router;
