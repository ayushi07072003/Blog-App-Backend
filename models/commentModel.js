const mongoose = require("mongoose");

const commentSchema = new mongoose.Schema({
    post: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Post",
        required: true,
    },
    user: {
        type: String, // or use ObjectId if referencing a User model
        required: true,
    },
    body: {
        type: String,
        required: true,
    }
});

module.exports = mongoose.model("Comment", commentSchema);
