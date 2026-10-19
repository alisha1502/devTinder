const mongoose = require('mongoose');

const connectionRequestSchema = new mongoose.Schema({
    fromUserId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
    },
    toUserId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
    },
    status: {
        type: String,
        requiredL: true,
        enum: {
            values: ["accepted", "rejected", "interested", "ignored"],
            message: `{VALUE} is incorrect status type`
        }
    }
}, {
    timestamps: true,
}
)

const ConnectionRequestModal = new mongoose.model("connectionRequest", connectionRequestSchema)

module.exports = ConnectionRequestModal