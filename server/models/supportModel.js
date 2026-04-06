import mongoose from "mongoose";

const supportSchema = new mongoose.Schema({

    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },

    issueType: {
        type: String,
        required: true
    },

    orderId: {
        type: String
    },

    description: {
        type: String,
        required: true
    },

    image: {
        type: String
    },

    status: {
        type: String,
        default: "Pending"
    }

}, { timestamps: true });

const Support = mongoose.model("Support", supportSchema);

export default Support;