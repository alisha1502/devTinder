const express = require('express');
const { userAuth } = require("../middlewares/auth");
const ConnectionRequestModal = require("../models/connectionRequest")
const User = require("../models/user")

const connectionReqRouter = express.Router();

connectionReqRouter.post("/request/send/:status/:toUserId", userAuth, async (req, res) => {
  try {
    const toUserId = req.params.toUserId;
    const fromUserId = req.user._id;
    const status = req.params.status;

    const allowedStatus = ["ignored", "interested"];
    if (!allowedStatus.includes(status)) {
      return res.status(400).json({ message: "Invalid status type" })
    }

    const existingUser = await User.findById(toUserId);
    if (!existingUser) {
      return res.status(404).json({ message: "User not found" })
    }

    const existingConnectionRequest = await ConnectionRequestModal.findOne({
      $or: [
        { toUserId, fromUserId },
        { toUserId: fromUserId, fromUserId: toUserId }
      ]
    });
    if (existingConnectionRequest) {
      return res.status(400).json({ message: "Connection request already exists" })
    }

    const connectionRequest = new ConnectionRequestModal({
      toUserId,
      fromUserId,
      status
    })

    const data = await connectionRequest.save();
    res.json({
      message: "Connection request has been sent successfully",
      data,
    })

  } catch (err) {
    res.status(400).send("Error updating password: " + err.message);
  }

})

connectionReqRouter.post("/request/respond/:status/:fromUserId", userAuth, async (req, res) => {
  try {
    const { fromUserId, status } = req.params;
    const loggedInUser = req.user._id;

    const allowedStatus = ["accepted", "rejected"];
    if (!allowedStatus.includes(status)) {
      return res.status(400).json({ message: "Invalid status type" })
    }

    const connectionRequest = await ConnectionRequestModal.findOne({
      _id: fromUserId,
      toUserId: loggedInUser,
      status: "interested"
    });

    if (!connectionRequest) {
      return res.status(404).json({ message: "Connection request not found" })
    }

    connectionRequest.status = status;
    const data = await connectionRequest.save();
    res.json({
      message: "Connection request has been responded successfully",
      data,
    })

  } catch (err) {
    res.status(400).send("Error updating password: " + err.message);
  }
})

module.exports = connectionReqRouter;