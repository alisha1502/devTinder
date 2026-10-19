const express = require('express');
const { userAuth } = require("../middlewares/auth");
const ConnectionRequestModal = require("../models/connectionRequest")

const connectionReqRouter = express.Router();

connectionReqRouter.post("/request/send/:status/:toUserId", userAuth, async (req, res) => {
  try {
    const toUserId = req.params.toUserId;
    const fromUserId = req.user._id;
    const status = req.params.status;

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

module.exports = connectionReqRouter;