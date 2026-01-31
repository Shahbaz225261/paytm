const express = require("express");
const { authMiddleware } = require("../middleware");
const { Account } = require("../db");
const router = express.Router();
router.use(express.json());
const mongoose = require("mongoose")
// create a route to get the available balance


router.get("/balance", authMiddleware, async (req, res) => {
  const account = await Account.findOne({
    userId: req.userId,
  });
  res.json({
    Balance: account.balance,
  });
});

// create a route to transfer the money to the user

router.post("/transfer", authMiddleware, async (req, res) => {
    const session = await mongoose.startSession();
    try {
        session.startTransaction();

        const { amount, to } = req.body;

        const account = await Account.findOne({
            userId: req.userId
        }).session(session);

        if (!account || account.balance < amount) {
            await session.abortTransaction();
            return res.status(400).json({
                msg: "Invalid user | insufficient balance"
            });
        }

        const toAccount = await Account.findOne({
            userId: to
        }).session(session);

        if (!toAccount) {
            await session.abortTransaction();
            return res.status(400).json({
                msg: "Invalid user to accept fund"
            });
        }

        // Transfer the money
        await Account.updateOne(
            { userId: req.userId },
            { $inc: { balance: -amount } }
        ).session(session);

        await Account.updateOne(
            { userId: to },
            { $inc: { balance: amount } }
        ).session(session);

        await session.commitTransaction();
        res.status(200).json({
            msg: "Money transferred successfully"
        });

    } catch (err) {
        await session.abortTransaction();
        res.status(500).json({
            msg: "Transaction failed",
            error: err.message
        });
    } finally {
        session.endSession(); 
    }
});


module.exports = router;
