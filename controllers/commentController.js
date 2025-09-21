const Post = require("../models/postModel");
const Comment = require("../models/commentModel");
const mongoose = require("mongoose");

exports.createComment = async (req, res) => {
    console.log("🔍 Post model type:", typeof Post); // should be 'function'
    
    try {
        const { post, user, body } = req.body;
        const comment = new Comment({
            post,
            user,
            body,
        });

        const savedComment = await comment.save();

        const updatedPost = await Post.findByIdAndUpdate(post,{$push: {comments: savedComment._id}}, {new:true}).populate("comments").exec();

        res.json({
            post:updatedPost,
        });

    } catch (err) {
        console.error("Error:", err);
        return res.status(500).json({ error: "Internal error", message: err.message });
    }
};
